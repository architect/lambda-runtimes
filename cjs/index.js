// Canonical runtime list: https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtimes.html
// Array order matters, newest (or most preferable) must always be at the top
// Runtimes still being tested out can be added, just not at runtimes[runtime][0]
let runtimes = {
  node: [
    'nodejs22.x',
    'nodejs24.x',
    'nodejs26.x',
  ],
  python: [
    'python3.12',
    'python3.13',
    'python3.14',
    'python3.15',
    'python3.11',
  ],
  java: [
    'java25',
    'java21',
    'java17.al2023',
    'java11.al2023',
    'java8.al2023',
    'java17',
    'java11',
    'java8.al2',
  ],
  dotnet: [
    'dotnet10',
  ],
  ruby: [
    'ruby3.4',
    'ruby4.0',
    'ruby3.3',
  ],
  custom: [
    'provided.al2023',
  ],
}

let runtimeVersions = {
  'nodejs26.x': {
    runtime:  'node',
    major:    '26',
    minor:    null,
    patch:    null,
    wildcard: '26.*.*',
  },
  'nodejs24.x': {
    runtime:  'node',
    major:    '24',
    minor:    null,
    patch:    null,
    wildcard: '24.*.*',
  },
  'nodejs22.x': {
    runtime:  'node',
    major:    '22',
    minor:    null,
    patch:    null,
    wildcard: '22.*.*',
  },
  'python3.15': {
    runtime:  'python',
    major:    '3',
    minor:    '15',
    patch:    null,
    wildcard: '3.15.*',
  },
  'python3.14': {
    runtime:  'python',
    major:    '3',
    minor:    '14',
    patch:    null,
    wildcard: '3.14.*',
  },
  'python3.13': {
    runtime:  'python',
    major:    '3',
    minor:    '13',
    patch:    null,
    wildcard: '3.13.*',
  },
  'python3.12': {
    runtime:  'python',
    major:    '3',
    minor:    '12',
    patch:    null,
    wildcard: '3.12.*',
  },
  'python3.11': {
    runtime:  'python',
    major:    '3',
    minor:    '11',
    patch:    null,
    wildcard: '3.11.*',
  },
  'java25': {
    runtime:  'java',
    major:    '25',
    minor:    null,
    patch:    null,
    wildcard: '25.*.*',
  },
  'java21': {
    runtime:  'java',
    major:    '21',
    minor:    null,
    patch:    null,
    wildcard: '21.*.*',
  },
  'java17.al2023': {
    runtime:  'java',
    major:    '17',
    minor:    null,
    patch:    null,
    wildcard: '17.*.*',
  },
  'java11.al2023': {
    runtime:  'java',
    major:    '11',
    minor:    null,
    patch:    null,
    wildcard: '11.*.*',
  },
  'java8.al2023': {
    runtime:  'java',
    major:    '8',
    minor:    null,
    patch:    null,
    wildcard: '8.*.*',
  },
  'java17': {
    runtime:  'java',
    major:    '17',
    minor:    null,
    patch:    null,
    wildcard: '17.*.*',
  },
  'java11': {
    runtime:  'java',
    major:    '11',
    minor:    null,
    patch:    null,
    wildcard: '11.*.*',
  },
  'java8.al2': {
    runtime:  'java',
    major:    '8',
    minor:    null,
    patch:    null,
    wildcard: '8.*.*',
  },
  'dotnet10': {
    runtime:  'dotnet',
    major:    '10',
    minor:    null,
    patch:    null,
    wildcard: '10.*',
  },
  'ruby4.0': {
    runtime:  'ruby',
    major:    '4',
    minor:    '0',
    patch:    null,
    wildcard: '4.0.*',
  },
  'ruby3.4': {
    runtime:  'ruby',
    major:    '3',
    minor:    '4',
    patch:    null,
    wildcard: '3.4.*',
  },
  'ruby3.3': {
    runtime:  'ruby',
    major:    '3',
    minor:    '3',
    patch:    null,
    wildcard: '3.3.*',
  },
}

let runtimeList = Object.values(runtimes).reduce((a, b) => a.concat(b), [])

let runtimesByArchitecture = {
  arm64: [
    ...runtimes.node,
    ...runtimes.python,
    ...runtimes.java,
    ...runtimes.dotnet,
    ...runtimes.ruby,
    ...runtimes.custom,
  ],
  x86_64: [
    ...runtimes.node,
    ...runtimes.python,
    ...runtimes.ruby,
    ...runtimes.java,
    ...runtimes.dotnet,
    ...runtimes.custom,
  ],
}

let architecturesByRuntime = {}
Object.values(runtimes).forEach(r => {
  r.forEach(runtime => {
    architecturesByRuntime[runtime] = []
    if (runtimesByArchitecture.arm64.includes(runtime)) {
      architecturesByRuntime[runtime].push('arm64')
    }
    if (runtimesByArchitecture.x86_64.includes(runtime)) {
      architecturesByRuntime[runtime].push('x86_64')
    }
  })
})

let aliases = {
  node:       'node',
  nodejs:     'node',
  'node.js':  'node',
  python:     'python',
  py:         'python',
  ruby:       'ruby',
  rb:         'ruby',
  java:       'java',
  dotnet:     'dotnet',
  '.net':     'dotnet',
  custom:     'custom',
}

let retiredRuntimes = {
  node: [
    'nodejs20.x',
    'nodejs18.x',
    'nodejs16.x',
    'nodejs14.x',
    'nodejs12.x',
    'nodejs10.x',
    'nodejs8.10',
    'nodejs6.10',
    'nodejs4.3-edge',
    'nodejs4.3',
    'nodejs', // 0.10
  ],
  python: [
    'python3.10',
    'python3.9',
    'python3.8',
    'python3.7',
    'python3.6',
    'python2.7',
  ],
  ruby: [
    'ruby3.2',
    'ruby2.7',
    'ruby2.5',
  ],
  java: [
    'java8',
  ],
  go: [
    'go1.x',
  ],
  dotnet: [
    'dotnet9',
    'dotnet8',
    'dotnet7',
    'dotnet6',
    'dotnet5.0',
    'dotnetcore3.1',
    'dotnetcore2.1',
    'dotnetcore2.0',
    'dotnetcore1.0',
  ],
  custom: [
    'provided.al2',
  ],
  provided: [
    'provided',
  ],
}

module.exports = {
  runtimes,
  runtimeVersions,
  runtimeList,
  runtimesByArchitecture,
  architecturesByRuntime,
  aliases,
  retiredRuntimes,
}
