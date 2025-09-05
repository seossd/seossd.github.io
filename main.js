/**
 * 1. 키 생성 함수
 * '키 생성' 버튼을 누르면 실행됩니다.
 * JSEncrypt 라이브러리를 이용해 공개키와 개인키를 생성하고 화면에 표시합니다.
 */
function generateKeys() {
    // 2048비트 키 사이즈로 JSEncrypt 객체 생성
    const crypt = new JSEncrypt({ default_key_size: 2048 });

    // 공개키와 개인키를 가져와서 화면의 textarea에 각각 넣어줍니다.
    document.getElementById('publicKey').value = crypt.getPublicKey();
    document.getElementById('privateKey').value = crypt.getPrivateKey();
    alert("키 생성이 완료되었습니다!");
}

/**
 * 2. 암호화 함수
 * '암호화 실행' 버튼을 누르면 실행됩니다.
 */
function encryptMessage() {
    // 화면에서 공개키와 원문 메시지를 가져옵니다.
    const publicKey = document.getElementById('publicKey').value;
    const plainText = document.getElementById('plainText').value;

    // 공개키나 메시지가 비어있는지 확인합니다.
    if (!publicKey || !plainText) {
        alert("먼저 키를 생성하고, 암호화할 메시지를 입력해주세요.");
        return;
    }

    // JSEncrypt 객체를 생성하고 공개키를 설정합니다.
    const crypt = new JSEncrypt();
    crypt.setPublicKey(publicKey);

    // 메시지를 암호화합니다.
    const encrypted = crypt.encrypt(plainText);

    // 암호화된 결과를 화면에 표시합니다.
    document.getElementById('encryptedText').value = encrypted;
}

/**
 * 3. 복호화 함수
 * '복호화 실행' 버튼을 누르면 실행됩니다.
 */
function decryptMessage() {
    // 화면에서 개인키와 암호화된 메시지를 가져옵니다.
    const privateKey = document.getElementById('privateKey').value;
    const encryptedText = document.getElementById('encryptedText').value;

    // 개인키나 암호문이 비어있는지 확인합니다.
    if (!privateKey || !encryptedText) {
        alert("먼저 키를 생성하고, 암호화된 메시지가 있는지 확인해주세요.");
        return;
    }

    // JSEncrypt 객체를 생성하고 개인키를 설정합니다.
    const crypt = new JSEncrypt();
    crypt.setPrivateKey(privateKey);

    // 메시지를 복호화합니다.
    const decrypted = crypt.decrypt(encryptedText);

    // 복호화에 성공했다면 결과를 화면에 표시합니다.
    if (decrypted) {
        document.getElementById('decryptedResult').innerText = decrypted;
    } else {
        // 복호화에 실패한 경우 (예: 키가 다름)
        alert("복호화에 실패했습니다. 올바른 개인키인지 확인하세요.");
        document.getElementById('decryptedResult').innerText = "복호화 실패!";
    }
}