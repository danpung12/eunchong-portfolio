// 도희 레퍼런스의 따뜻한 선화 감성을 한 스푼만 절제해 담은 미니 일러스트 컴포넌트

/** 상단 내비게이션 이름 옆 작은 마크 */
export function HeaderBrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="32" height="32" rx="10" fill="#FBECE0" stroke="#E8D3C2" strokeWidth="1.2" />
      {/* 귀 */}
      <circle cx="11.5" cy="12" r="3.4" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="1.9" />
      <circle cx="24.5" cy="12" r="3.4" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="1.9" />
      {/* 얼굴 */}
      <ellipse cx="18" cy="19.5" rx="9.2" ry="8.2" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="1.9" />
      {/* 볼 터치 */}
      <ellipse cx="12.6" cy="21" rx="1.9" ry="1.15" fill="#F4B89B" opacity="0.85" />
      <ellipse cx="23.4" cy="21" rx="1.9" ry="1.15" fill="#F4B89B" opacity="0.85" />
      {/* 눈·미소 */}
      <circle cx="14.7" cy="18.6" r="1.25" fill="#3B2B26" />
      <circle cx="21.3" cy="18.6" r="1.25" fill="#3B2B26" />
      <path d="M16.5 21.4C17.1 22.2 18.9 22.2 19.5 21.4" stroke="#3B2B26" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** 태성 스타일 좌측 프로필 카드에 인물 사진 대신 들어가는 따뜻한 개발자 일러스트 */
export function ProfileMascotIllustration({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="노트북 앞에서 개발하는 따뜻한 선화 캐릭터 일러스트"
    >
      {/* 부드러운 살구-크림 배경 */}
      <rect width="280" height="320" fill="#FBECE1" />
      <circle cx="216" cy="72" r="68" fill="#F7DEC9" opacity="0.7" />
      <circle cx="54" cy="240" r="56" fill="#FCE7C8" opacity="0.65" />

      {/* 작은 반짝임 포인트 */}
      <path
        d="M55 68L58 76L66 79L58 82L55 90L52 82L44 79L52 76L55 68Z"
        fill="#F2B880"
      />
      <circle cx="222" cy="108" r="4" fill="#2458D3" opacity="0.28" />
      <circle cx="72" cy="116" r="3" fill="#E3976B" opacity="0.55" />

      {/* 작은 말풍선 (코드 브래킷) */}
      <rect x="184" y="48" width="54" height="30" rx="12" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="2.4" />
      <path d="M196 78L191 86L204 78" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M195 76.5H204.5" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M202 58L196.5 63L202 68" stroke="#2458D3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M220 58L225.5 63L220 68" stroke="#2458D3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M213.5 56.5L208.5 69.5" stroke="#E3976B" strokeWidth="2.2" strokeLinecap="round" />

      {/* 둥근 귀 */}
      <circle cx="96" cy="98" r="21" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="3.5" />
      <circle cx="96" cy="98" r="10.5" fill="#F8D2BE" />
      <circle cx="184" cy="98" r="21" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="3.5" />
      <circle cx="184" cy="98" r="10.5" fill="#F8D2BE" />

      {/* 몸통(어깨) */}
      <path
        d="M84 226C84 192 108 176 140 176C172 176 196 192 196 226V250H84V226Z"
        fill="#FFFFFF"
        stroke="#3B2B26"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* 코발트 포인트 칼라/스웨터 라인 */}
      <path
        d="M95 212C107 202 122 197 140 197C158 197 173 202 185 212"
        stroke="#2458D3"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* 얼굴 */}
      <ellipse cx="140" cy="145" rx="60" ry="52" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="3.5" />

      {/* 볼 터치 */}
      <ellipse cx="104" cy="156" rx="11" ry="6.5" fill="#F5BCA0" opacity="0.78" />
      <ellipse cx="176" cy="156" rx="11" ry="6.5" fill="#F5BCA0" opacity="0.78" />

      {/* 눈 */}
      <circle cx="118" cy="142" r="5.5" fill="#3B2B26" />
      <circle cx="116.2" cy="140" r="1.8" fill="#FFFFFF" />
      <circle cx="162" cy="142" r="5.5" fill="#3B2B26" />
      <circle cx="160.2" cy="140" r="1.8" fill="#FFFFFF" />

      {/* 코와 미소 */}
      <ellipse cx="140" cy="151" rx="4.2" ry="3" fill="#3B2B26" />
      <path
        d="M132 158.5C134.8 162.5 138 162.5 140 159.5C142 162.5 145.2 162.5 148 158.5"
        stroke="#3B2B26"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 따뜻한 책상 면 */}
      <path d="M24 252H256" stroke="#3B2B26" strokeWidth="3.2" strokeLinecap="round" />

      {/* 커피 머그 (오른쪽) */}
      <path d="M227 219C227 213 231 211 231 206" stroke="#D99B72" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M236 219C236 214 239 212 239 208" stroke="#D99B72" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M245 231H250C253.5 231 255.5 233.5 255.5 237C255.5 240.5 253.5 243 250 243H245"
        stroke="#3B2B26"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <rect x="218" y="225" width="27" height="27" rx="5" fill="#FCE2AE" stroke="#3B2B26" strokeWidth="3" />

      {/* 노트북 본체 */}
      <rect x="66" y="196" width="136" height="56" rx="10" fill="#F2EFEA" stroke="#3B2B26" strokeWidth="3.5" />
      {/* 노트북 뒷면 작은 로고 (단정한 코발트 원 + 체크) */}
      <circle cx="134" cy="224" r="11" fill="#EBF2FF" stroke="#2458D3" strokeWidth="2.2" />
      <path d="M129.5 224.5L132.5 227.5L139 220.5" stroke="#2458D3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

      {/* 노트북 위 살짝 올린 작은 앞발 */}
      <ellipse cx="86" cy="197" rx="11" ry="7.5" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="3.2" />
      <ellipse cx="182" cy="197" rx="11" ry="7.5" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="3.2" />
    </svg>
  );
}

/** 도희 레퍼런스의 '학력 및 자격' 제목 옆 작은 독서 캐릭터 아이콘 */
export function EducationMascotIcon({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* 귀 */}
      <circle cx="15" cy="13" r="4.8" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="2.2" />
      <circle cx="15" cy="13" r="2.2" fill="#F8D2BE" />
      <circle cx="33" cy="13" r="4.8" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="2.2" />
      <circle cx="33" cy="13" r="2.2" fill="#F8D2BE" />
      {/* 얼굴 */}
      <ellipse cx="24" cy="22" rx="13" ry="11" fill="#FFFFFF" stroke="#3B2B26" strokeWidth="2.2" />
      {/* 동그란 안경 */}
      <circle cx="19.2" cy="21.5" r="3.6" fill="#EBF2FF" fillOpacity="0.55" stroke="#3B2B26" strokeWidth="1.7" />
      <circle cx="28.8" cy="21.5" r="3.6" fill="#EBF2FF" fillOpacity="0.55" stroke="#3B2B26" strokeWidth="1.7" />
      <path d="M22.8 21.5H25.2" stroke="#3B2B26" strokeWidth="1.7" />
      {/* 눈 */}
      <circle cx="19.2" cy="21.5" r="1.2" fill="#3B2B26" />
      <circle cx="28.8" cy="21.5" r="1.2" fill="#3B2B26" />
      {/* 볼 터치 */}
      <ellipse cx="14.5" cy="25" rx="2.1" ry="1.2" fill="#F4B89B" opacity="0.85" />
      <ellipse cx="33.5" cy="25" rx="2.1" ry="1.2" fill="#F4B89B" opacity="0.85" />
      {/* 펼친 책 */}
      <path
        d="M11 32.5C15.5 30.5 20.5 31 24 33.5C27.5 31 32.5 30.5 37 32.5V41.5C32.5 39.8 27.5 40.3 24 42.5C20.5 40.3 15.5 39.8 11 41.5V32.5Z"
        fill="#FCE2AE"
        stroke="#3B2B26"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path d="M24 33.5V42" stroke="#3B2B26" strokeWidth="1.8" />
    </svg>
  );
}
