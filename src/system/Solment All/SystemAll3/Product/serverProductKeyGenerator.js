let productkeysolmentallsystemactivatorkeygenerated;

let requestNameYourOrganization;
let requestYourContactEmailAddres;
let requestYourCountryRegion;
let requestYourNameAndSurname;

let productkeysolmentallsystemactivatorKeyServerDes = ['473M7-H82X3-9PQYY-P234F-7XTG9', 'JCXFD-668YK-R76GW-8H488-8HRT9', '728M8-6GD7Q-M7837-T85QW-F5W2Q', '8FN6J-7YMRR-NF9RY-9NDCR-2P9N9', 'FKYHR-KJT9G-YJ7TK-M42HT-4J9J7', 'FND46-WG383-JX5V6-85PD2-59J8W', '4PJ9P-MFXCX-7RRH2-9XHQ4-FNPGX', '67TQP-89H3N-34PC4-48XC3-HDGW2', '3KDG4-X434N-X86KX-Q35QJ-JPH79', 'RN2V3-6722W-V3YWQ-5C275-52CN7', 'C7V56-N928V-47P3P-W924K-W8QF2', '28439-N63QY-795G3-M39GJ-9K6DT', '4HRXX-3X49K-5QJ78-5GH99-J94VM', 'WK8J2-7C27P-8YQ73-29KY8-8G4YN', 'M9NMF-3JF83-8376Q-R8KN9-YW6GW', '7T9JH-RGR7G-6MT2T-QT4K3-9GGQV'];

function requestGenerateRandomProductKeySolmentAllProductOS() {
    setTimeout(() => {
        reportTextDescription = "Отправлен запрос на генерацию ключа продукта для Solment All. Название организации: " + requestNameYourOrganization + ". Email addres: " + requestYourContactEmailAddres + ". Регион: " + requestYourCountryRegion + ". Имя отправителя: " + requestYourNameAndSurname;
        SolmentReportHelpSystemFuture();
    }, 1000);

    function generateRandomStringProductKeyRoot(length) {
        const charactersKeyProduct = 'BCDFGHJKMNPQRTVWXY2345678923456789';
        let resultKeyPr = '';
        for (let iRand = 0; iRand < length; iRand++) {
            const randomIndexKeyPr = Math.floor(Math.random() * charactersKeyProduct.length);
            resultKeyPr += charactersKeyProduct.charAt(randomIndexKeyPr);
        }
        return resultKeyPr;
    }
    
    productkeysolmentallsystemactivatorkeygenerated = `${generateRandomStringProductKeyRoot(5)}-${generateRandomStringProductKeyRoot(5)}-${generateRandomStringProductKeyRoot(5)}-${generateRandomStringProductKeyRoot(5)}-${generateRandomStringProductKeyRoot(5)}`;

    setTimeout(() => {
        reportTextDescription = "На устройстве " + deviceNameSolmentAll + " была выполнена активация Solment All с помощью ключа продукта " + productkeysolmentallsystemactivatorkeygenerated + "   Вход был выполнен в " + logFormattedDateSystem;
        SolmentReportHelpSystemFuture();
    }, 1000);
}