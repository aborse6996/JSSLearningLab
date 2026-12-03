import * as fs from 'fs';
import * as path from 'path';
import * as ts from 'typescript';

export interface DiscoveredComponent {
  componentFilePath: string;
  componentName: string;
  propsTypeName: string;
  displayName: string;
}

export interface SitecoreComponentDiscoveryWarning {
  componentName: string;
  componentFilePath: string;
  expectedPropsTypeName: string;
}

export interface SitecoreComponentDiscoveryResult {
  components: DiscoveredComponent[];
  warnings: SitecoreComponentDiscoveryWarning[];
}

export type SitecoreComponentTagResult =
  | {
      status: 'marked';
    }
  | {
      status: 'not-marked';
    }
  | {
      status: 'props-type-missing';
      expectedPropsTypeName: string;
    };

export function discoveryComponentFiles(componentsDirectory = 'src/components'): string[] {
  const absoluteDirectory = path.resolve(componentsDirectory);

  const entries = fs.readdirSync(absoluteDirectory, { withFileTypes: true });

  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.tsx'))
    .map((entry) => {
      const absoluteFilePath = path.join(absoluteDirectory, entry.name);

      return path.relative(process.cwd(), absoluteFilePath);
    });
}

export function createDiscoveryComponent(filePath: string): DiscoveredComponent {
  const componentName = path.parse(filePath).name;

  const propsTypeName = `${componentName}Props`;

  const displayName = componentName.replace(/([a-z0-9])([A-Z])/g, '$1 $2');

  return { componentFilePath: filePath, componentName, propsTypeName, displayName };
}

export function inspectSitecoreComponentTag(
  filePath: string,
  propsTypeName: string
): SitecoreComponentTagResult {
  const source = fs.readFileSync(path.resolve(filePath), 'utf-8');

  const sourceFile = ts.createSourceFile(
    filePath,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX
  );

  const markedPropsDeclaration = sourceFile.statements.find(
    (statement): statement is ts.TypeAliasDeclaration | ts.InterfaceDeclaration =>
      (ts.isTypeAliasDeclaration(statement) || ts.isInterfaceDeclaration(statement)) &&
      ts.getJSDocTags(statement).some((tag) => tag.tagName.text === 'sitecoreComponent')
  );

  if (!markedPropsDeclaration) {
    return {
      status: 'not-marked',
    };
  }

  if (markedPropsDeclaration.name.text !== propsTypeName) {
    return {
      status: 'props-type-missing',
      expectedPropsTypeName: propsTypeName,
    };
  }

  if (!markedPropsDeclaration) {
    return {
      status: 'not-marked',
    };
  }

  if (markedPropsDeclaration.name.text !== propsTypeName) {
    return {
      status: 'props-type-missing',
      expectedPropsTypeName: propsTypeName,
    };
  }

  return {
    status: 'marked',
  };
}

export function discoverComponents(
  componentsDirectory: string = 'src/components'
): SitecoreComponentDiscoveryResult {
  const components: DiscoveredComponent[] = [];

  const warnings: SitecoreComponentDiscoveryWarning[] = [];

  const componentFiles = discoveryComponentFiles(componentsDirectory);

  for (const componentFile of componentFiles) {
    const component = createDiscoveryComponent(componentFile);

    const inspection = inspectSitecoreComponentTag(
      component.componentFilePath,
      component.propsTypeName
    );

    if (inspection.status === 'marked') {
      components.push(component);
      continue;
    }

    if (inspection.status === 'props-type-missing') {
      warnings.push({
        componentName: component.componentName,
        componentFilePath: component.componentFilePath,
        expectedPropsTypeName: inspection.expectedPropsTypeName,
      });
    }
  }

  return {
    components,
    warnings,
  };
}
