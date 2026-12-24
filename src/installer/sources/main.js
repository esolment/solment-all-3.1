const { maxHeaderSize } = require('http');
const path = require('node:path');
const { from } = require('responselike');
const {app, BrowserWindow, ipcMain} = require('electron');
const url = require('url');
const fs = require('fs');
const { exec } = require('child_process');

let win;
let saBuildNumberNODEJSMainIPCrs = "24086";
let saSAVersionNODEJSMainIPCrs = "Solment All 3";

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

    ipcMain.on('installerSAMAINDEF-DisplayResolutionCrashToEconomyEnergyAndFast', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)

        const command = '"S:\\sources\\SystemAll3\\Drivers\\nDisplay192x8\\DisplayResolutionCrash.exe"';
        
        exec(command, (error, stdout, stderr) => {
            if (error) {
                console.error(`Error in command to start sollogon: ${error.message}`);
                return;
            }
            if (stderr) {
                console.error(`Error in command to start sollogon: ${stderr}`);
                return;
            }
            console.log(`Result of command  start sollogonto:\n${stdout}`);
        });
    });

    ipcMain.on('installerSAMAINDEF-EnterPASSBBCC', (event) => {
      const webContents = event.sender
      win = BrowserWindow.fromWebContents(webContents)

      
      
      
      const command = '"S:\\sources\\sollogon‮ein.exe"';
      
      exec(command, (error, stdout, stderr) => {
          if (error) {
              console.error(`Error in command to start sollogon: ${error.message}`);
              return;
          }
          if (stderr) {
              console.error(`Ошибка в выводе команды: ${stderr}`);
              return;
          }
          console.log(`Результат выполнения команды:\n${stdout}`);
      });

    });

    ipcMain.on('installerSAMAINDEF-CopySystemFile', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)

        
        
        const command = '"S:\\sources\\sacop‮ein.exe"';
        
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

    ipcMain.on('installerSAMAINDEF-ExtractSystemFile', (event) => {
      const webContents = event.sender
      win = BrowserWindow.fromWebContents(webContents)

      
      
      const command = '"S:\\sources\\saextract‮ein.exe"';
      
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
  
    ipcMain.on('installerSAMAINDEF-InstallFeaturesApplicationsUpdates', (event) => {
      const webContents = event.sender
      win = BrowserWindow.fromWebContents(webContents)

      
      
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

    ipcMain.on('installerSAMAINDEF-FileExplorerFilesApp', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)

        

        const ps1FilePath = 'S:/sources/Files.App_3.4_x_x64_shellScript.ps1'; // Укажите путь к вашему .ps1 файлу

        exec(`powershell.exe -File "${ps1FilePath}"`, (error, stdout, stderr) => {
          if (error) {
            console.error(`Ошибка выполнения скрипта: ${error.message}`);
            return;
          }
          console.log(`Результат выполнения скрипта:\n${stdout}`);
        });

    });

    // SA Version

    ipcMain.on('installerSAMAINDEF-VersionSAISININSTALLisPro', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
        
        

        const filePath = path.join('C:\\Solment All\\SystemAll3', 'solsys.nie');
        const fileContent = 'let versionSolmentAllSystem = "' + saSAVersionNODEJSMainIPCrs + '"; let versionPHSolmentAllSystem = "Pro"; let buildSolmentAllSystem = "' + saBuildNumberNODEJSMainIPCrs + '";';

        fs.writeFile(filePath, fileContent, (err) => {
            if (err) {
                console.error('Error in create file solsys.nie:', err);
            } else {
                console.log('File solsys.nie created successfully');
            }
        });
    });

    ipcMain.on('installerSAMAINDEF-VersionSAISININSTALLisHome', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
        
        

        const filePath = path.join('C:\\Solment All\\SystemAll3', 'solsys.nie');
        const fileContent = 'let versionSolmentAllSystem = "' + saSAVersionNODEJSMainIPCrs + '"; let versionPHSolmentAllSystem = "Home"; let buildSolmentAllSystem = "' + saBuildNumberNODEJSMainIPCrs + '";';

        fs.writeFile(filePath, fileContent, (err) => {
            if (err) {
                console.error('Error in create file solsys.nie:', err);
            } else {
                console.log('File solsys.nie created successfully');
            }
        });
    });

    ipcMain.on('installerSAMAINDEF-VersionSAISININSTALLisEnterprise', (event) => {
        const webContents = event.sender;
        win = BrowserWindow.fromWebContents(webContents);
        
        
        
    
        const filePath = path.join('C:\\Solment All\\SystemAll3', 'solsys.nie');
        const fileContent = 'let versionSolmentAllSystem = "' + saSAVersionNODEJSMainIPCrs + '"; let versionPHSolmentAllSystem = "Enterprise"; let buildSolmentAllSystem = "' + saBuildNumberNODEJSMainIPCrs + '";';
    
        fs.writeFile(filePath, fileContent, (err) => {
            if (err) {
                console.error('Error creating file solsys.nie:', err);
            } else {
                console.log('File solsys.nie created successfully');
            }
        });
    });
    
    ipcMain.on('installerSAMAINDEF-VersionSAISININSTALLisPresent', (event) => {
        const webContents = event.sender;
        win = BrowserWindow.fromWebContents(webContents);
        
        
        
    
        const filePath = path.join('C:\\Solment All\\SystemAll3', 'solsys.nie');
        const fileContent = 'let versionSolmentAllSystem = "' + saSAVersionNODEJSMainIPCrs + '"; let versionPHSolmentAllSystem = "Present"; let buildSolmentAllSystem = "' + saBuildNumberNODEJSMainIPCrs + '";';
    
        fs.writeFile(filePath, fileContent, (err) => {
            if (err) {
                console.error('Error creating file solsys.nie:', err);
            } else {
                console.log('File solsys.nie created successfully');
            }
        });
    });
    
    ipcMain.on('installerSAMAINDEF-VersionSAISININSTALLisOlder', (event) => {
        const webContents = event.sender;
        win = BrowserWindow.fromWebContents(webContents);
        
        
        
    
        const filePath = path.join('C:\\Solment All\\SystemAll3', 'solsys.nie');
        const fileContent = 'let versionSolmentAllSystem = "' + saSAVersionNODEJSMainIPCrs + '"; let versionPHSolmentAllSystem = "Older"; let buildSolmentAllSystem = "' + saBuildNumberNODEJSMainIPCrs + '";';
    
        fs.writeFile(filePath, fileContent, (err) => {
            if (err) {
                console.error('Error creating file solsys.nie:', err);
            } else {
                console.log('File solsys.nie created successfully');
            }
        });
    });
    
    ipcMain.on('installerSAMAINDEF-VersionSAISININSTALLisEducation', (event) => {
        const webContents = event.sender;
        win = BrowserWindow.fromWebContents(webContents);
        
        
        
    
        const filePath = path.join('C:\\Solment All\\SystemAll3', 'solsys.nie');
        const fileContent = 'let versionSolmentAllSystem = "' + saSAVersionNODEJSMainIPCrs + '"; let versionPHSolmentAllSystem = "Education"; let buildSolmentAllSystem = "' + saBuildNumberNODEJSMainIPCrs + '";';
    
        fs.writeFile(filePath, fileContent, (err) => {
            if (err) {
                console.error('Error creating file solsys.nie:', err);
            } else {
                console.log('File solsys.nie created successfully');
            }
        });
    });
    

    // end SA Version

    // AutoRun

    ipcMain.on('installerSAMAINDEF-AutoRunSASystem', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
        
        
        const taskXml = `
        <Task xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
          <RegistrationInfo>
            <Author>(C)Solment Bros Corporation.</Author>
            <Description>Solament All Kernel.</Description>
          </RegistrationInfo>
          <Triggers>
            <BootTrigger>
              <Enabled>true</Enabled>
            </BootTrigger>
            <LogonTrigger>
              <Enabled>true</Enabled>
            </LogonTrigger>
          </Triggers>
          <Principals>
            <Principal>
              <UserId>S-1-5-18</UserId>
              <RunLevel>HighestAvailable</RunLevel>
            </Principal>
          </Principals>
          <Settings>
            <MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy>
            <DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>
            <StopIfGoingOnBatteries>false</StopIfGoingOnBatteries>
            <AllowHardTerminate>true</AllowHardTerminate>
            <StartWhenAvailable>false</StartWhenAvailable>
            <RunOnlyIfNetworkAvailable>false</RunOnlyIfNetworkAvailable>
            <IdleSettings>
              <Duration>PT10M</Duration>
              <WaitTimeout>PT1H</WaitTimeout>
              <StopOnIdleEnd>true</StopOnIdleEnd>
              <RestartOnIdle>false</RestartOnIdle>
            </IdleSettings>
            <AllowStartOnDemand>true</AllowStartOnDemand>
            <Enabled>true</Enabled>
            <Hidden>false</Hidden>
            <RunOnlyIfIdle>false</RunOnlyIfIdle>
            <DisallowStartOnRemoteAppSession>false</DisallowStartOnRemoteAppSession>
            <UseUnifiedSchedulingEngine>true</UseUnifiedSchedulingEngine>
            <WakeToRun>false</WakeToRun>
            <ExecutionTimeLimit>PT8760H</ExecutionTimeLimit>
            <Priority>7</Priority>
          </Settings>
          <Actions Context="Author">
            <Exec>
              <Command>C:\\Solment All\\saekrnl.exe</Command>
            </Exec>
          </Actions>
        </Task>
        `;
        
        const taskName = 'SA Kernel';
        const folderName = 'SolmentBros';
        const taskFolderPath = `C:\\Windows\\System32\\Tasks\\${folderName}`;
        const taskPath = `${taskFolderPath}\\${taskName}`;
        
        // Создание папки, если она не существует
        if (!fs.existsSync(taskFolderPath)){
          fs.mkdirSync(taskFolderPath);
        }
        
        fs.writeFile(`${taskPath}.xml`, taskXml, (err) => {
          if (err) {
            console.error(err);
            return;
          }
          // Исправленная команда для создания задачи
          exec(`schtasks.exe /Create /XML "${taskPath}.xml" /TN "${folderName}\\${taskName}"`, (error, stdout, stderr) => {
            if (error) {
              console.error(`Ошибка при создании задачи: ${error.message}`);
              return;
            }
            console.log('Задача успешно создана');
          });
        });
        
    });



    // end AutoRun

    // end installer SA

    // shutdown.nie

    ipcMain.on('shutdownCommand-RBT', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
            
        
        const command = 'shutdown /r /t 0';
        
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
        
            
        
        const command = 'shutdown /s /t 0';
        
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
        
        
        exec("rundll32.exe powrprof.dll, SetSuspendState 0,1,0");

    });

    // end shutdown.nie

    // file explorer

    ipcMain.on('solmentAllFileExplorer-STARTSPACEDRIVE', (event) => {
        const webContents = event.sender
        win = BrowserWindow.fromWebContents(webContents)
        
        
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