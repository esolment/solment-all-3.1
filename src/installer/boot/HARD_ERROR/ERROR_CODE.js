let HARD_ERROR_CODE = "CRITICAL_PROCESS_DIED";
let BSOD_HARD_ERROR_START_VALUE = 1;
let BSODRepeatNumber = parseInt(localStorage.getItem('BSODRepeatNumber')) || 0;
localStorage.setItem('BSODRepeatNumber', BSODRepeatNumber);

// HARD_ERROR_CODE is a stop code system :(