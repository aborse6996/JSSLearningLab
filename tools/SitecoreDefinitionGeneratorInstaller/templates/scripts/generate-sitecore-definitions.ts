import { generateSitecoreDefinitions } from './sitecore-definition';
import { discoverComponents } from './sitecore-definition/discovery';

const supportsColor =
  (process.stdout.isTTY || process.stderr.isTTY) && process.env.NO_COLOR === undefined;

function colorize(value: string, colorCode: string): string {
  if (!supportsColor) {
    return value;
  }

  return `\u001b[${colorCode}m${value}\u001b[0m`;
}

const red = (value: string) => colorize(value, '31');
const green = (value: string) => colorize(value, '32');
const cyan = (value: string) => colorize(value, '36');

function printGenerationSummary(
  discoveryResult: ReturnType<typeof discoverComponents>,
  results: ReturnType<typeof generateSitecoreDefinitions>
): void {
  const successfulCount = results.filter((result) => result.success).length;

  const failedCount = results.length - successfulCount;

  console.log(cyan('\n--- Generation Summary ---\n'));

  console.log(green(`Components discovered: ${discoveryResult.components.length}`));

  console.log(
    discoveryResult.warnings.length > 0
      ? red(`Discovery warnings: ${discoveryResult.warnings.length}`)
      : green(`Discovery warnings: ${discoveryResult.warnings.length}`)
  );

  console.log(green(`Successfully generated: ${successfulCount}`));

  console.log(
    failedCount > 0
      ? red(`Failed generations: ${failedCount}`)
      : green(`Failed generations: ${failedCount}`)
  );
}

const discoveryResult = discoverComponents();

if (discoveryResult.warnings.length > 0) {
  console.warn(cyan('\n--- Sitecore component discovery warnings ---\n'));

  discoveryResult.warnings.forEach((warning) => {
    console.warn(red(`WARNING: ${warning.componentName}`));
    console.warn(red(`File: ${warning.componentFilePath}`));
    console.warn(red(`Expected props type: ${warning.expectedPropsTypeName}`));
    console.warn('');
  });
}

const results = generateSitecoreDefinitions(discoveryResult.components);

console.log(cyan('\n--- Sitecore definition generation results ---\n'));

results.forEach((result) => {
  if (result.success) {
    console.log(green(`SUCCESS: ${result.componentName} -> ${result.outputPath}`));
  } else {
    console.log(red(`FAILED: ${result.componentName} -> ${result.error}`));
  }
});

printGenerationSummary(discoveryResult, results);

const hasDiscoveryWarnings = discoveryResult.warnings.length > 0;

const hasGenerationFailures = results.some(
  (result) => !result.success
);

if (hasDiscoveryWarnings || hasGenerationFailures) {
  process.exitCode = 1;
}