const { maxHeaderSize } = require('http');
const path = require('node:path');
const { from } = require('responselike');
const {app, BrowserWindow, ipcMain} = require('electron');
const url = require('url');

let win;

function handleSetTitle (event, title) {
    const webContents = event.sender
    const win = BrowserWindow.fromWebContents(webContents)
    win.setTitle(title)
  }

function createWindow() {

    win = new BrowserWindow({
        autoHideMenuBar: true,
        width: maxHeaderSize,
        height: maxHeaderSize,
        icon: __dirname + "/Solment-All-3.1-Present.ico",
        fullscreen: true,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
    });

    win.loadURL(url.format({
        pathname: path.join(__dirname, 'Solment All 3.1 Present.html'),
        protocol: 'file:',
        slashes: true
    }));

    win.on('closed', () => {
        win = null;
    });

    // Node.js system control

    // installer SA

    ipcMain.on('installerSAMAINDEF-FileExplorerFilesApp', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)

        const { exec } = require('child_process');
        
         // Запускаем PowerShell с повышенными привилегиями
        const command = 'Add-AppxPackage -path "C:\\Solment All\\SystemApps\\Installers\\Files.App_appinstall.3.4.x\\Files.Package_3.4.x_x64_arm64_Stable\\Files.Package_3.4.1.0_x64_arm64_Stable.msixbundle"';
        const options = {
        shell: 'powershell.exe',
        args: ['-ExecutionPolicy', 'Bypass', '-Command', command],
        windowsHide: true
  };

  // Запускаем команду в PowerShell с повышенными привилегиями
  exec('Start-Process -FilePath powershell.exe -ArgumentList \'-NoProfile -ExecutionPolicy Bypass -Command "' + command + '"\'', options, (error, stdout, stderr) => {
    if (error) {
      console.error('Ошибка выполнения команды:', error);
      event.reply('installerSAMAINDEF-FileExplorerFilesApp-Reply', 'Ошибка выполнения команды');
    } else {
      console.log('Команда успешно выполнена');
      event.reply('installerSAMAINDEF-FileExplorerFilesApp-Reply', 'Команда успешно выполнена');
    }
  });
    });

    // installer SA

    // shutdown.nie

    ipcMain.on('shutdownCommand-RBT', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
            const { exec } = require('child_process');
        
        const command = 'regedit';
        
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`Ошибка выполнения команды: ${error.message}`);
                return;
            }
            if (stderr) {
                console.error(`Ошибка в выводе команды: ${stderr}`);
                return;
            }
            console.log(`Результат выполнения команды:\n${stdout}`);
        });
    });

    ipcMain.on('shutdownCommand-SHTDWN', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
            const { exec } = require('child_process');
        
        const command = 'regedit';
        
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`Ошибка выполнения команды: ${error.message}`);
                return;
            }
            if (stderr) {
                console.error(`Ошибка в выводе команды: ${stderr}`);
                return;
            }
            console.log(`Результат выполнения команды:\n${stdout}`);
        });
            


    });

    ipcMain.on('shutdownCommand-SLPMD', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
        const { exec } = require('child_process');
        exec("rundll32.exe powrprof.dll, SetSuspendState 0,1,0");

    });

    // end shutdown.nie

    // file explorer

    ipcMain.on('solmentAllFileExplorer-STARTSPACEDRIVE', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
        const { exec } = require('child_process');
        exec('"C:\\Solment All\\SystemAll3\\FileExplorer\\Files_3.4.1.0_x64__1y0xx7n9077q4\\Files.App\\Assets\\FilesOpenDialog\\Files.App.Launcher.exe"', (error, stdout, stderr) => {
            if (error) {
              console.error(`Ошибка выполнения: ${error}`);
              return;
            }
            console.log(`stdout: ${stdout}`);
            console.error(`stderr: ${stderr}`);
          });
    });

    // end file explorer

    // end Node.js system control

}

app.whenReady().then(() => {
    ipcMain.on('set-title', handleSetTitle)
    createWindow()
  
    app.on('activate', function () {
      if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
  })
  
  app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit()
  })