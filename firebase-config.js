// =============================================================================
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBpGvT1aB_Do5Ve0xt-WWIFt-muZs8I9zI",
  authDomain: "stockgamefamily.firebaseapp.com",
  projectId: "stockgamefamily",
  storageBucket: "stockgamefamily.firebasestorage.app",
  messagingSenderId: "445354155328",
  appId: "1:445354155328:web:cfbccb2dedd15ccd7a2ea5",
  measurementId: "G-CM85W2G4CW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
// =============================================================================
// 사용 방법:
// 1. Firebase Console에서 프로젝트를 만든다.
// 2. Authentication > Sign-in method > Anonymous 를 켠다.
// 3. Realtime Database 를 만든다.
// 4. 프로젝트 설정 > 일반 > 내 앱 > 웹 앱 등록 > SDK 설정 및 구성 값 복사
// 5. 아래 FIREBASE_CONFIG 에 붙여넣는다.
// 6. ENABLE_FIREBASE 를 true 로 바꾼다.
//
// 아직 Firebase를 만들기 전이라면:
// - ENABLE_FIREBASE 를 false 로 두면 index.html 이 테스트 모드(싱글플레이)로 동작합니다.
// - 이 모드에서는 방 공유와 실시간 멀티플레이는 비활성화되고, 혼자서 기능을 테스트할 수 있습니다.
//
// 참고:
// - file:// 로 직접 열면 브라우저에 따라 ES Module 제약이 있을 수 있습니다.
// - 그런 경우 README.md 의 "정적 서버로 실행" 방법을 따라 주세요.
// =============================================================================
//
// 공식 참고:
// - Firebase Web Setup:
//   https://firebase.google.com/docs/web/setup
// - Realtime Database Web Start:
//   https://firebase.google.com/docs/database/web/start
// - Anonymous Auth:
//   https://firebase.google.com/docs/auth/web/anonymous-auth
//
// 간단 테스트용 Rules 예시(개발 단계 전용):
// {
//   "rules": {
//     ".read": "auth != null",
//     ".write": "auth != null"
//   }
// }
//
// 실제 가족 서비스로 오래 운영할 때는 방 코드별 쓰기 권한, 플레이어 본인 데이터 권한,
// 호스트만 가능한 쓰기 영역 등을 Rules로 더 세밀하게 나누는 것을 권장합니다.
// ---------------------------------------------------------------------------

export const ENABLE_FIREBASE = true;

export const FIREBASE_CONFIG = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_DATABASE_NAME.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID",
};
