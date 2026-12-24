let cmdVersion = "Solment Bros Solment All [Version 3.2.36827.1429]";

            // Cmd Handle Command Submission && cmd commands
            function cmdHandleCommandSubmission() {
                // Read the command from the input field
                var cmdCommand = cmdReadFromConsole();
              
                // Write the command to the console
                cmdWriteToConsole("<br>X:\\\Sources>" + cmdCommand);
              
                // Clear the input field
                cmdClearInputField();

                // Execute the command
                if (cmdCommand === "help") {
                    // help
                    cmdWriteToConsole("This list contains a list of commands for this terminal.<br><br>clear - Clears the command line.<br>exit - Сloses the command line.<br>date - Displays the current date and time.<br>color green - Sets the color of the text on the command line, use other colors after the word 'color'.<br>random - Outputs a random number to the console.<br>ver -  Displays a disk volume label and serial number.<br>fullscreen - Launching the console in full-screen mode.<br>fullscreen none - Вisables fullscreen mode.");
                } else if (cmdCommand === "fullscreen none") {
                    document.getElementById("cmd-SolmentAll").style.width = "1181px";
                    document.getElementById("cmd-SolmentAll").style.height = "650px";
                    document.getElementById("cmd-SolmentAllheader-fullscreen-SolmentAll-container-to-false").innerHTML = "<div id='cmd-SolmentAllheader-fullscreen-SolmentAll' onclick='fullscreenCmd()'><img src='System-log/fullscreen/@fullscreen-image-theme-dark.png' id='cmd-SolmentAllheader-fullscreen-image-SolmentAll' onclick='fullscreenCmd()'></div>";
                } else if (cmdCommand === "fullscreen") {
                    document.getElementById("cmd-SolmentAll").style.width = "100%";
                    document.getElementById("cmd-SolmentAll").style.height = "100%";
                    document.getElementById("cmd-SolmentAll").style.top = "0";
                    document.getElementById("cmd-SolmentAll").style.left = "0";
                    document.getElementById("cmd-SolmentAllheader-fullscreen-SolmentAll-container-to-false").innerHTML = "<div id='cmd-SolmentAllheader-fullscreen-SolmentAll' onclick='fullscreenFalseCmd()'><img src='System-log/fullscreen/@fullscreen-image-theme-dark.png' id='cmd-SolmentAllheader-fullscreen-image-SolmentAll' onclick='fullscreenFalseCmd()'></div>";
                } else if (cmdCommand === "ver") {
                    cmdWriteToConsole(cmdVersion);
                } else if (cmdCommand === "color yellow") {
                    // color cmd
                    document.getElementById("cmd-SolmentAll").style.color = 'yellow';
                    document.getElementById("commandInput").style.color = 'yellow';
                } else if (cmdCommand === "color pink") {
                    document.getElementById("cmd-SolmentAll").style.color = 'purple';
                    document.getElementById("commandInput").style.color = 'purple';
                } else if (cmdCommand === "color blue") {
                    document.getElementById("cmd-SolmentAll").style.color = 'blue';
                    document.getElementById("commandInput").style.color = 'blue';
                } else if (cmdCommand === "color white") {
                    document.getElementById("cmd-SolmentAll").style.color = 'white';
                    document.getElementById("commandInput").style.color = 'white';
                } else if (cmdCommand === "color red") {
                    document.getElementById("cmd-SolmentAll").style.color = 'red';
                    document.getElementById("commandInput").style.color = 'red';
                } else if (cmdCommand === "color green") {
                    document.getElementById("cmd-SolmentAll").style.color = 'green';
                    document.getElementById("commandInput").style.color = 'green';
                } else if (cmdCommand === "exit") {
                    // exit
                    document.getElementById("containerStarter-cmd-SolmentAll").innerHTML = "<link rel='stylesheet' href='SystemAll3/SisAsa/cmdS - 12.10.2023/Starter-Breaker/cmd-stopPosition.css'>";
                    document.getElementById("cmd-SolmentAll").setAttribute("class", "cmd-SolmentAll-stopPosition");

                    document.getElementById("cmdConsole").innerHTML = "Solment Bros Solment All [Version 3.2.36827.1429]<br>(c) Solment Bros Corporation. All rights reserved.<br><br>X:\\\Sources>";
                    cmdInstallOpenPosition = 1;
                    captureScreen();
                } else if (cmdCommand === "cd ..") {
                    // cd
                  document.getElementById("cd-pc").innerHTML = "disabled";
                } else if (cmdCommand === "cd A:") {
                    document.getElementById("cd-pc-two").innerHTML = "disabled";
                } else if (cmdCommand === "rd / A: s/ q") {
                    setInterval(() => {
                        setInterval(() => {
                            var cdNumVist = 924772502472058057205825702840234890832402384409028402348230482424239492909879806869076879670678609760 * 1000000000000003948e3 + 14e9;
                            var cdNumVistTwo = 420382038203209582034088230492393084023984 / 9823928024782424824823 * 2830293990999;
                            var result = cdNumVist / cdNumVistTwo * cdNumVist + cdNumVistTwo * cdNumVist;
                            cmdWriteToConsole(result);
                        }, 1);
                    }, 20);
                    setInterval(() => {
                        cmdWriteToConsole("var h=this||self;function l(){return void 0!==window.solmentall&&void 0!==window.solmentall.kOPI&&0!==window.solmentall.kOPI?window.solmentall.kOPI:null};var m,n=[];function p(a){for(var b;a&&(!a.getAttribute||!(b=a.getAttribute('eid'));)a=a.parentNode;return b||m}function q(a){for(var b=null;a&&(!a.getAttribute||!(b=a.getAttribute('leid')));)a=a.parentNod");
                    }, 50);
                    setInterval(() => {
                        document.getElementById("cmdConsole").innerHTML = "";
                    }, 700);
                    document.getElementById("cd-pc-three-style").innerHTML = "";
                } else if (cmdCommand === "cmd") {
                    cmdWriteToConsole("Solment Bros Solment All [Version 3.2.36827.1429]<br>(c) Solment Bros Corporation. All rights reserved.<br><br>X:\\\Sources>")
                } else if (cmdCommand === "clear") {
                    // clear
                    document.getElementById("cmdConsole").innerHTML = "Solment Bros Solment All [Version 3.2.36827.1429]<br>(c) Solment Bros Corporation. All rights reserved.<br><br>X:\\\Sources>";
                } else if (cmdCommand === "hi") {
                    // hi
                    cmdWriteToConsole("Hello, world!");
                } else if (cmdCommand === "date") {
                    // date
                    cmdWriteToConsole(new Date().toString());
                    BSOD_HARD_ERROR_START_VALUE = 2;
                } else if (cmdCommand === "random") {
                    // random
                    cmdWriteToConsole(Math.random().toString());
                } else if (cmdCommand === "SolmentDevTools") {
                    // SolmentDevTools
                    SOLMENT_DEV_TOOLS_WINDOW_START_POSITION = 2;
                    /*setTimeout (() => {
                        document.getElementById("contianerBreakerStarterDesktop-SolmentAll").innerHTML = "<link rel='stylesheet' href='SystemAll3/SysRoot96/-rd-desktop-sol-desV-2.0.css'>";
                        document.getElementById("container-to-stoped-getstarted-stylesheets-installer").innerHTML = "";
                        document.getElementById("container-to-stoped-StSeJt-Sytles-commonCss").innerHTML = "";
                        document.getElementById("container-rd-d-e-conect-hotkeys").innerHTML = "<script src='SystemAll3/pg start/run.js'></script>";
                    
                        document.getElementById("taskbar-container").innerHTML = "<div id='taskbar-ani-start'></div>";
                    }, 100);
                    setTimeout (() => {
                        document.getElementById("taskbar-container").innerHTML = "";
                        document.getElementById("taskbar").style.display = "flex";
                    }, 1100);
                    var startMenuButton = document.getElementById("start-menu-taskbar-button-start");
                    startMenuButton.addEventListener("mousedown", function() {
                      startMenuButton.style.transform = "scale(0.8)";
                    });
                    startMenuButton.addEventListener("mouseup", function() {
                        startMenuButton.style.transform = "scale(1)";
                    });
                    */
                } else if (cmdCommand === "explorer") {
                    startSolmentAllFileExplorerRedirection();
                }
                else {
                    cmdWriteToConsole("'" + cmdCommand + "' is not recognized as an internal or external command.<br>If the specified command should be executable, check the spelling.");
                }
              }