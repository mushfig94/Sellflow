const { spawn } = require('node:child_process');
const { platform } = require('node:os');

const isWindows = platform() === 'win32';
const processes = [];
let stopping = false;

function start(name, npmScript) {
  const command = isWindows ? (process.env.ComSpec || 'cmd.exe') : 'npm';
  const args = isWindows
    ? ['/d', '/s', '/c', `npm run ${npmScript}`]
    : ['run', npmScript];
  const child = spawn(command, args, {
    stdio: 'inherit',
    detached: !isWindows,
    windowsHide: true,
  });

  processes.push({ name, child });

  child.once('error', (error) => {
    console.error(`Could not start ${name}:`, error.message);
    stop(1);
  });

  child.once('exit', (code, signal) => {
    if (!stopping) {
      console.log(`${name} stopped${signal ? ` (${signal})` : ''}.`);
      stop(code ?? 1);
    }
  });
}

function killProcessTree(child) {
  if (!child.pid) return Promise.resolve();

  if (isWindows) {
    return new Promise((resolve) => {
      const killer = spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], {
        stdio: 'ignore',
        windowsHide: true,
      });
      killer.once('error', resolve);
      killer.once('exit', resolve);
    });
  }

  try {
    process.kill(-child.pid, 'SIGTERM');
  } catch (error) {
    if (error.code !== 'ESRCH') console.error(error);
  }
  return Promise.resolve();
}

async function stop(exitCode = 0) {
  if (stopping) return;
  stopping = true;

  await Promise.all(processes.map(({ child }) => killProcessTree(child)));
  process.exitCode = exitCode;
}

process.once('SIGINT', () => stop(0));
process.once('SIGTERM', () => stop(0));

start('Fake API', 'api');
start('Angular', 'serve:angular');
