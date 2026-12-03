const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process')

const supportsColor =
    (process.stdout.isTTY || process.stderr.isTTY) && process.env.NO_COLOR === undefined;

function colorize(value, colorCode) {
    if (!supportsColor) {
        return value;
    }

    return `\u001b[${colorCode}m${value}\u001b[0m`;
}

const red = (value) => colorize(value, '31');
const green = (value) => colorize(value, '32');
const yellow = (value) => colorize(value, '33')
const cyan = (value) => colorize(value, '36');

const projectRoot = process.cwd()

const installerDirectory = __dirname

const templatesDirectory = path.join(installerDirectory, 'templates')

const packageJsonPath = path.join(projectRoot, 'package.json')

console.log(cyan(`Target project:`), yellow(`${projectRoot}`));
console.log(cyan(`Installer location:`), yellow(`${installerDirectory}`));
console.log(cyan(`Templates location:`), yellow(`${templatesDirectory}`));

console.log(
    cyan('Templates directory exists:'),
    fs.existsSync(templatesDirectory)
);

function validateProjectRoot() {
    if (!fs.existsSync(packageJsonPath)) {
        throw new Error('package.json was not found. Run this installer from the project root.')
    }

    let packageJson;

    try {
        const packageJsonContent = fs.readFileSync(packageJsonPath, 'utf-8')

        packageJson = JSON.parse(packageJsonContent)
    } catch (error) {
        throw new Error(
            `Unable to read or parse package.json: ${error.message}`
        );
    }

    const dependencies = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies,
    };

    const hasSitecoreJssDependency = Object.keys(dependencies).some((dependencyName) => dependencyName.startsWith('@sitecore-jss/'))

    if (!hasSitecoreJssDependency) {
        throw new Error('No Sitecore JSS dependencies were found in package.json.')
    }

    return packageJson
}

const packageJson = validateProjectRoot();

const sitecoreJssVersion =
    packageJson.dependencies?.['@sitecore-jss/sitecore-jss-nextjs'] ??
    packageJson.devDependencies?.['@sitecore-jss/sitecore-jss-nextjs'];

if (!sitecoreJssVersion) {
    throw new Error(
        red('Could not determine the Sitecore JSS version from package.json.')
    );
}

const requiredDevDependencies = {
    typescript: '~4.9.4',
    'ts-node': '^10.9.1',
    prettier: '^2.8.3',
    '@types/prettier': '^2.7.3',
    '@types/node': '^18.11.18',
    '@sitecore-jss/sitecore-jss-dev-tools': sitecoreJssVersion,
};

function getMinimumVersion(versionRange) {
    const match = versionRange.match(/^[~^]?(\d+)\.(\d+)\.(\d+)/)

    if (!match) {
        throw new Error(`Unsupported dependency version format: ${versionRange}`)
    }

    return {
        major: Number(match[1]),
        minor: Number(match[2]),
        patch: Number(match[3]),
    }
}

function compareVersions(firstVersion, secondVersion) {
    const first = getMinimumVersion(firstVersion)
    const second = getMinimumVersion(secondVersion)

    if (first.major !== second.major) {
        return first.major - second.major;
    }

    if (first.minor !== second.minor) {
        return first.minor - second.minor;
    }

    return first.patch - second.patch;
}

function checkDependencies(packageJson) {
    const projectDependencies = {
        ...packageJson.dependencies,
        ...packageJson.devDependencies,
    }

    const missingDependencies = [];
    const outdatedDependencies = [];
    const compatibleDependencies = [];
    const incompatibleDependencies = [];

    for (const [dependencyName, requiredVersion] of Object.entries(requiredDevDependencies)) {
        const declaredVersion = projectDependencies[dependencyName];

        if (!declaredVersion) {
            missingDependencies.push({
                name: dependencyName,
                requiredVersion
            })

            continue
        }

        const declared = getMinimumVersion(declaredVersion);
        const required = getMinimumVersion(requiredVersion);

        if (declared.major < required.major) {
            outdatedDependencies.push({
                name: dependencyName,
                declaredVersion,
                requiredVersion,
            });

            continue;
        }

        if (declared.major > required.major) {
            incompatibleDependencies.push({
                name: dependencyName,
                declaredVersion,
                requiredVersion,
            });

            continue;
        }

        const comparison = compareVersions(
            declaredVersion,
            requiredVersion
        );

        if (comparison < 0) {
            outdatedDependencies.push({
                name: dependencyName,
                declaredVersion,
                requiredVersion,
            });
        } else {
            compatibleDependencies.push({
                name: dependencyName,
                declaredVersion,
                requiredVersion,
            });
        }
    }

    return {
        missingDependencies,
        outdatedDependencies,
        compatibleDependencies,
        incompatibleDependencies,
    };
}

function installDependencies(dependencyCheck) {
    const {
        missingDependencies,
        outdatedDependencies,
        incompatibleDependencies
    } = dependencyCheck

    if (incompatibleDependencies.length > 0) {
        const details = incompatibleDependencies
            .map(
                (dependency) =>
                    `${dependency.name}: ${dependency.declaredVersion} (required: ${dependency.requiredVersion})`
            )
            .join('\n');

        throw new Error(
            `Incompatible dependencies were found:\n${details}\nReview these versions before continuing.`
        );
    }

    const dependenciesToInstall = [
        ...missingDependencies,
        ...outdatedDependencies,
    ];

    if (dependenciesToInstall.length === 0) {
        console.log(green('\nAll required dependencies are declared with compatible versions.'));
        return;
    }

    const packageSpecifications = dependenciesToInstall.map(
        (dependency) => {
            const validName =
                /^(@[a-z0-9._-]+\/)?[a-z0-9][a-z0-9._-]*$/i.test(
                    dependency.name
                );

            const validVersion =
                /^[~^]?\d+\.\d+\.\d+(?:-[0-9a-z.-]+)?$/i.test(
                    dependency.requiredVersion
                );

            if (!validName || !validVersion) {
                throw new Error(
                    `Invalid package specification: ${dependency.name}@${dependency.requiredVersion}`
                );
            }

            return `${dependency.name}@${dependency.requiredVersion}`;
        }
    );

    console.log(cyan('\n--- Installing required dependencies ---\n'));

    console.log(
        cyan(`Packages to install or update: ${packageSpecifications.length}`)
    );

    execSync(cyan(
        `npm install --save-dev ${packageSpecifications.join(' ')}`,
        {
            cwd: projectRoot,
            stdio: 'inherit',
        }
    ));

    console.log(green('\nDependencies installed successfully.'));
}

const dependencyCheck = checkDependencies(packageJson);

console.log(cyan('\n--- Dependency Check ---\n'));

console.log(
    'Missing:',
    dependencyCheck.missingDependencies.length
);

console.log(
    'Outdated:',
    dependencyCheck.outdatedDependencies.length
);

console.log(
    'Compatible:',
    dependencyCheck.compatibleDependencies.length
);

console.log(
    'Incompatible:',
    dependencyCheck.incompatibleDependencies.length
);

if (dependencyCheck.missingDependencies > 0) {
    console.log(red('\nMissing dependencies:'));
    console.log(dependencyCheck.missingDependencies);
}

if (dependencyCheck.outdatedDependencies > 0) {
    console.log(red('\nOutdated dependencies:'));
    console.log(dependencyCheck.outdatedDependencies);
}

if (dependencyCheck.incompatibleDependencies > 0) {
    console.log(red('\nIncompatible dependencies:'));
    console.log(dependencyCheck.incompatibleDependencies);
}



installDependencies(dependencyCheck);

console.log(cyan('\nProject validation:'), green('passed'));
console.log(cyan(`Project name:`), yellow(`${packageJson.name}`));

function createDirectory(directoryPath) {
    fs.mkdirSync(directoryPath, { recursive: true })

    return directoryPath
}

function copyTemplateFile(templateRelativePath, destinationRelativePath) {
    const sourcePath = path.join(templatesDirectory, templateRelativePath)

    const destinationPath = path.join(projectRoot, destinationRelativePath)

    if (!fs.existsSync(sourcePath)) {
        throw new Error(`Template file not found: ${sourcePath}`)
    }

    if (fs.existsSync(destinationPath)) {
        console.warn(yellow(`SKIPPED: ${destinationRelativePath} already exists.`))

        return false
    }

    createDirectory(path.dirname(destinationPath))

    fs.copyFileSync(
        sourcePath,
        destinationPath,
        fs.constants.COPYFILE_EXCL
    )

    console.log(green(`COPIED: ${destinationRelativePath}`))

    return true
}

function registerNpmScripts() {
    const packageJsonContent = fs.readFileSync(packageJsonPath, 'utf-8')

    const packageJson = JSON.parse(packageJsonContent)

    if (!packageJson.scripts) {
        packageJson.scripts = {}
    }

    const scriptsToRegister = {
        'generate:sitecore-definitions':
            'ts-node --project tsconfig.scripts.json scripts/generate-sitecore-definitions.ts',

        'generate:sitecore-manifest':
            'npm run generate:sitecore-definitions && jss manifest',
    }

    let hasChanges = false

    for (const [scriptName, command] of Object.entries(scriptsToRegister)) {
        if (!Object.prototype.hasOwnProperty.call(packageJson.scripts, scriptName)) {
            packageJson.scripts[scriptName] = command;

            console.log(green(`ADDED npm script: ${scriptName}`))

            hasChanges = true;

            continue;
        }

        if (packageJson.scripts[scriptName] === command) {
            console.log(cyan(`UNCHANGED npm script: ${scriptName}`));
            continue;
        }

        console.warn(
            yellow(`SKIPPED npm script: ${scriptName} already exists with a different command.`)
        );
    }

    if (hasChanges) {
        fs.writeFileSync(
            packageJsonPath,
            `${JSON.stringify(packageJson, null, 2)}\n`,
            'utf8'
        );

        console.log('package.json updated successfully.');
    }
}

const templateFiles = [
    {
        source: 'scripts/sitecore-definition/parser.ts',
        destination: 'scripts/sitecore-definition/parser.ts',
    },
    {
        source: 'scripts/sitecore-definition/field-mapper.ts',
        destination: 'scripts/sitecore-definition/field-mapper.ts',
    },
    {
        source: 'scripts/sitecore-definition/generator.ts',
        destination: 'scripts/sitecore-definition/generator.ts',
    },
    {
        source: 'scripts/sitecore-definition/writer.ts',
        destination: 'scripts/sitecore-definition/writer.ts',
    },
    {
        source: 'scripts/sitecore-definition/discovery.ts',
        destination: 'scripts/sitecore-definition/discovery.ts',
    },
    {
        source: 'scripts/sitecore-definition/index.ts',
        destination: 'scripts/sitecore-definition/index.ts',
    },
    {
        source: 'scripts/generate-sitecore-definitions.ts',
        destination: 'scripts/generate-sitecore-definitions.ts',
    },
    {
        source: 'tsconfig.scripts.json',
        destination: 'tsconfig.scripts.json',
    },
];

const requiredDirectories = [
    path.join(projectRoot, 'scripts'),
    path.join(projectRoot, 'scripts', 'sitecore-definition'),
]

requiredDirectories.forEach((directory) => {
    createDirectory(directory)
})

console.log('Required directories created successfully.');

templateFiles.forEach((file) => {
    copyTemplateFile(file.source, file.destination)
})

console.log(green('\nGenrator file installation completed.\n'))

registerNpmScripts();