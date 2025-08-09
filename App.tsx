import React, { useState, FormEvent, useMemo, useEffect, useRef, DragEvent } from 'react';

type Orientation = 'horizontal' | 'vertical';
type Screen = 'home' | 'bigTextApp' | 'greetingsApp' | 'rockPaperScissorsApp' | 'compassApp' | 'timerApp' | 'calendarApp';

// Big Text App Component
const BigTextApp: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
  const [text, setText] = useState<string>('');
  const [view, setView] = useState<'input' | 'display'>('input');
  const [orientation, setOrientation] = useState<Orientation>('horizontal');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      setView('display');
    }
  };

  const handleReturnToInput = () => {
    setView('input');
  };

  if (view === 'display') {
    const h1BaseClasses = "font-extrabold text-black tracking-tighter break-all text-center leading-none select-none";
    const horizontalClasses = "text-8xl sm:text-9xl md:text-[12rem] lg:text-[16rem] xl:text-[20rem]";
    const verticalClasses = "transform rotate-90 text-8xl sm:text-9xl md:text-[10rem] lg:text-[14rem] xl:text-[18rem]";

    return (
      <div
        className="bg-white min-h-screen w-full flex items-center justify-center p-4 cursor-pointer overflow-hidden"
        onClick={handleReturnToInput}
        role="button"
        aria-label={`'${text}'가 표시됨. 클릭하여 입력 화면으로 돌아가기.`}
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleReturnToInput(); }}
      >
        <h1 className={`${h1BaseClasses} ${orientation === 'horizontal' ? horizontalClasses : verticalClasses}`}>
          {text}
        </h1>
      </div>
    );
  }

  return (
    <main className="bg-white min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans relative">
       <button
        onClick={onGoHome}
        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
        aria-label="닫기"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div className="w-full max-w-lg text-center">
        <h1 className="text-3xl md:text-4xl text-gray-800 mb-2 font-light">
          큰 글씨로 보기
        </h1>
        <p className="text-gray-500 mb-8 text-base md:text-lg">
          표시할 단어나 문장을 입력하고 Enter 키를 누르세요.
        </p>

        <div className="flex justify-center space-x-4 mb-10">
          <button
            onClick={() => setOrientation('horizontal')}
            className={`px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-200 ease-in-out transform focus:outline-none focus:ring-4 focus:ring-blue-500/50 ${
              orientation === 'horizontal'
                ? 'bg-blue-500 text-white shadow-lg scale-105'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            aria-pressed={orientation === 'horizontal'}
          >
            가로
          </button>
          <button
            onClick={() => setOrientation('vertical')}
            className={`px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-200 ease-in-out transform focus:outline-none focus:ring-4 focus:ring-blue-500/50 ${
              orientation === 'vertical'
                ? 'bg-blue-500 text-white shadow-lg scale-105'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
            aria-pressed={orientation === 'vertical'}
          >
            세로
          </button>
        </div>

        <form onSubmit={handleSubmit} className="w-full">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="여기에 입력하세요..."
            className="w-full p-4 text-xl md:text-2xl bg-white border-2 border-gray-300 rounded-lg shadow-sm text-center text-black placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-300 ease-in-out"
            aria-label="단어 입력"
            autoFocus
          />
          <button type="submit" className="hidden" aria-hidden="true">제출</button>
        </form>
      </div>
    </main>
  );
};

// Greetings App Component
const greetingsData = [
    { country: '가나', countryEn: 'Ghana', language: 'Twi', greeting: 'Akwaaba', pronunciation: '아콰바' },
    { country: '그리스', countryEn: 'Greece', language: 'Greek', greeting: 'Γειά σου (Yassou)', pronunciation: '야수' },
    { country: '나이지리아', countryEn: 'Nigeria', language: 'Hausa', greeting: 'Sannu', pronunciation: '산누' },
    { country: '남아프리카 공화국', countryEn: 'South Africa', language: 'Zulu', greeting: 'Sawubona', pronunciation: '사우보나' },
    { country: '네덜란드', countryEn: 'Netherlands', language: 'Dutch', greeting: 'Hallo', pronunciation: '할로' },
    { country: '노르웨이', countryEn: 'Norway', language: 'Norwegian', greeting: 'Hei', pronunciation: '헤이' },
    { country: '뉴질랜드', countryEn: 'New Zealand', language: 'Māori', greeting: 'Kia ora', pronunciation: '키아 오라' },
    { country: '덴마크', countryEn: 'Denmark', language: 'Danish', greeting: 'Hej', pronunciation: '헤이' },
    { country: '대한민국', countryEn: 'South Korea', language: 'Korean', greeting: '안녕하세요 (Annyeonghaseyo)', pronunciation: '안녕하세요' },
    { country: '독일', countryEn: 'Germany', language: 'German', greeting: 'Guten Tag', pronunciation: '구텐 탁' },
    { country: '러시아', countryEn: 'Russia', language: 'Russian', greeting: 'Здравствуйте (Zdravstvuyte)', pronunciation: '즈드라스트부이쩨' },
    { country: '루마니아', countryEn: 'Romania', language: 'Romanian', greeting: 'Salut', pronunciation: '살룻' },
    { country: '말레이시아', countryEn: 'Malaysia', language: 'Malay', greeting: 'Selamat pagi', pronunciation: '슬라맛 파기' },
    { country: '멕시코', countryEn: 'Mexico', language: 'Spanish', greeting: 'Hola', pronunciation: '올라' },
    { country: '몽골', countryEn: 'Mongolia', language: 'Mongolian', greeting: 'Сайн уу (Sain uu)', pronunciation: '사인 오' },
    { country: '미국', countryEn: 'USA', language: 'English', greeting: 'Hello', pronunciation: '헬로우' },
    { country: '베트남', countryEn: 'Vietnam', language: 'Vietnamese', greeting: 'Xin chào', pronunciation: '씬 짜오' },
    { country: '브라질', countryEn: 'Brazil', language: 'Portuguese', greeting: 'Olá', pronunciation: '올라' },
    { country: '스웨덴', countryEn: 'Sweden', language: 'Swedish', greeting: 'Hej', pronunciation: '헤이' },
    { country: '스페인', countryEn: 'Spain', language: 'Spanish', greeting: 'Hola', pronunciation: '올라' },
    { country: '아랍에미리트', countryEn: 'UAE', language: 'Arabic', greeting: 'مرحبا (Marhaba)', pronunciation: '마르하바' },
    { country: '아르헨티나', countryEn: 'Argentina', language: 'Spanish', greeting: 'Hola', pronunciation: '올라' },
    { country: '아이슬란드', countryEn: 'Iceland', language: 'Icelandic', greeting: 'Góðan daginn', pronunciation: '고단 다인' },
    { country: '아일랜드', countryEn: 'Ireland', language: 'Irish', greeting: 'Dia dhuit', pronunciation: '디아 그위치' },
    { country: '에티오피아', countryEn: 'Ethiopia', language: 'Amharic', greeting: 'ሰላም (Selam)', pronunciation: '셀람' },
    { country: '영국', countryEn: 'United Kingdom', language: 'English', greeting: 'Hello', pronunciation: '헬로우' },
    { country: '우크라이나', countryEn: 'Ukraine', language: 'Ukrainian', greeting: 'Привіт (Pryvit)', pronunciation: '프리빗' },
    { country: '이란', countryEn: 'Iran', language: 'Persian', greeting: 'سلام (Salaam)', pronunciation: '살람' },
    { country: '이스라엘', countryEn: 'Israel', language: 'Hebrew', greeting: 'שלום (Shalom)', pronunciation: '샬롬' },
    { country: '이집트', countryEn: 'Egypt', language: 'Arabic', greeting: 'مرحبا (Marhaba)', pronunciation: '마르하바' },
    { country: '이탈리아', countryEn: 'Italy', language: 'Italian', greeting: 'Ciao', pronunciation: '차오' },
    { country: '인도', countryEn: 'India', language: 'Hindi', greeting: 'नमस्ते (Namaste)', pronunciation: '나마스떼' },
    { country: '인도네시아', countryEn: 'Indonesia', language: 'Indonesian', greeting: 'Selamat siang', pronunciation: '슬라맛 시앙' },
    { country: '일본', countryEn: 'Japan', language: 'Japanese', greeting: 'こんにちは (Konnichiwa)', pronunciation: '곤니치와' },
    { country: '중국', countryEn: 'China', language: 'Mandarin', greeting: '你好 (Nǐ hǎo)', pronunciation: '니하오' },
    { country: '체코', countryEn: 'Czech Republic', language: 'Czech', greeting: 'Ahoj', pronunciation: '아호이' },
    { country: '캐나다', countryEn: 'Canada', language: 'English/French', greeting: 'Hello / Bonjour', pronunciation: '헬로우 / 봉주르' },
    { country: '케냐', countryEn: 'Kenya', language: 'Swahili', greeting: 'Jambo', pronunciation: '잠보' },
    { country: '콜롬비아', countryEn: 'Colombia', language: 'Spanish', greeting: 'Hola', pronunciation: '올라' },
    { country: '태국', countryEn: 'Thailand', language: 'Thai', greeting: 'สวัสดี (Sawasdee)', pronunciation: '사와디' },
    { country: '터키', countryEn: 'Turkey', language: 'Turkish', greeting: 'Merhaba', pronunciation: '메르하바' },
    { country: '페루', countryEn: 'Peru', language: 'Spanish', greeting: 'Hola', pronunciation: '올라' },
    { country: '포르투갈', countryEn: 'Portugal', language: 'Portuguese', greeting: 'Olá', pronunciation: '올라' },
    { country: '폴란드', countryEn: 'Poland', language: 'Polish', greeting: 'Cześć', pronunciation: '체시치' },
    { country: '프랑스', countryEn: 'France', language: 'French', greeting: 'Bonjour', pronunciation: '봉주르' },
    { country: '핀란드', countryEn: 'Finland', language: 'Finnish', greeting: 'Moi', pronunciation: '모이' },
    { country: '필리핀', countryEn: 'Philippines', language: 'Filipino', greeting: 'Kamusta', pronunciation: '카무스타' },
    { country: '헝가리', countryEn: 'Hungary', language: 'Hungarian', greeting: 'Szia', pronunciation: '시아' },
    { country: '호주', countryEn: 'Australia', language: 'English', greeting: 'G\'day', pronunciation: '그데이' },
];

const GreetingsApp: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredGreetings = useMemo(() => {
        const lowercasedTerm = searchTerm.toLowerCase();
        if (!lowercasedTerm) return greetingsData;
        return greetingsData.filter(item => 
            item.country.toLowerCase().includes(lowercasedTerm) ||
            item.countryEn.toLowerCase().includes(lowercasedTerm)
        );
    }, [searchTerm]);

    return (
        <div className="bg-gray-100 min-h-screen font-sans">
            <header className="sticky top-0 bg-white/80 backdrop-blur-md shadow-sm z-10">
                <div className="container mx-auto px-4 py-3">
                    <div className="relative">
                        <h1 className="text-2xl font-bold text-gray-800 text-center">세계의 인사</h1>
                        <button
                            onClick={onGoHome}
                            className="absolute top-1/2 -translate-y-1/2 right-0 text-gray-500 hover:text-gray-800 transition-colors"
                            aria-label="닫기"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className="mt-4">
                        <input
                            type="text"
                            placeholder="나라 이름 (한글 또는 영어)으로 검색..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
            </header>
            <main className="container mx-auto p-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredGreetings.length > 0 ? (
                        filteredGreetings.map((item, index) => (
                            <div key={index} className="bg-white rounded-xl shadow-md p-6 transition-transform transform hover:-translate-y-1">
                                <h2 className="text-xl font-bold text-gray-800">{item.country} <span className="text-base font-normal text-gray-500">({item.countryEn})</span></h2>
                                <p className="text-sm text-gray-500 mb-3">{item.language}</p>
                                <p className="text-2xl font-semibold text-blue-600 my-2">{item.greeting}</p>
                                <p className="text-gray-600">발음: {item.pronunciation}</p>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 col-span-full text-center mt-8">검색 결과가 없습니다.</p>
                    )}
                </div>
            </main>
        </div>
    );
};

// Rock Paper Scissors App Component
const RockPaperScissorsApp: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
    const [result, setResult] = useState<'rock' | 'paper' | 'scissors' | null>(null);
    const [isDeciding, setIsDeciding] = useState(false);
    const options = {
        rock: { label: '바위', emoji: '✊', color: 'bg-gray-400' },
        paper: { label: '보', emoji: '🖐️', color: 'bg-blue-400' },
        scissors: { label: '가위', emoji: '✌️', color: 'bg-red-400' },
    };

    const decide = () => {
        if (isDeciding) return;
        setIsDeciding(true);
        setResult(null);

        setTimeout(() => {
            const choices = Object.keys(options) as ('rock' | 'paper' | 'scissors')[];
            const finalResult = choices[Math.floor(Math.random() * choices.length)];
            setResult(finalResult);
            setIsDeciding(false);
        }, 1200);
    };
    
    const ResultDisplay = () => {
        if (isDeciding) {
            return (
                <div className="animate-pulse text-2xl text-gray-600">
                    고르는 중...
                </div>
            );
        }
        if (result) {
            const { label, emoji, color } = options[result];
            return (
                <div className="animate-pop-in flex flex-col items-center gap-4">
                    <div className={`w-36 h-36 rounded-full flex items-center justify-center shadow-lg ${color}`}>
                         <span className="text-7xl" role="img" aria-label={label}>{emoji}</span>
                    </div>
                    <p className="text-3xl font-bold text-gray-800">{label}</p>
                </div>
            );
        }
        return (
            <div className="w-36 h-36 border-4 border-dashed border-gray-300 rounded-full flex items-center justify-center">
                <span className="text-5xl text-gray-400">?</span>
            </div>
        );
    };
    
    const style = `
        @keyframes pop-in {
            0% { transform: scale(0.5); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
        }
        .animate-pop-in { animation: pop-in 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both; }
    `;

    return (
        <main className="bg-gray-100 min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans relative">
            <style>{style}</style>
            <button
                onClick={onGoHome}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors z-10"
                aria-label="닫기"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            <h1 className="text-3xl md:text-4xl text-gray-800 mb-8 font-bold">가위, 바위, 보</h1>
            <div className="h-56 flex items-center justify-center">
                <ResultDisplay />
            </div>
            <button
                onClick={decide}
                disabled={isDeciding}
                className="mt-8 px-10 py-4 bg-green-500 text-white font-bold text-xl rounded-lg shadow-md hover:bg-green-600 focus:outline-none focus:ring-4 focus:ring-green-500/50 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300"
            >
                {isDeciding ? '결정 중...' : '선택!'}
            </button>
        </main>
    );
};

// Compass App Component
type AssemblyStep = 'dial' | 'needle' | 'glass' | 'complete';
type CompassPart = 'dial' | 'needle' | 'glass';
type PermissionStatus = 'idle' | 'requesting' | 'granted' | 'denied' | 'unsupported';

const CompassApp: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
    const [currentStep, setCurrentStep] = useState<AssemblyStep>('dial');
    const [assembled, setAssembled] = useState({ dial: false, needle: false, glass: false });
    const [permissionStatus, setPermissionStatus] = useState<PermissionStatus>('idle');
    const [heading, setHeading] = useState<number | null>(null);
    const [shakePart, setShakePart] = useState<CompassPart | null>(null);

    const isAssembled = currentStep === 'complete';

    useEffect(() => {
        if (!isAssembled) return;

        const handleOrientation = (event: DeviceOrientationEvent) => {
            const h = (event as any).webkitCompassHeading ?? (event.alpha !== null ? 360 - event.alpha : null);
            if (h !== null) {
                setHeading(h);
                if (permissionStatus !== 'granted') setPermissionStatus('granted');
            }
        };

        const requestPermission = async () => {
            setPermissionStatus('requesting');
            if (typeof (DeviceOrientationEvent as any).requestPermission === 'function') {
                try {
                    const permissionState = await (DeviceOrientationEvent as any).requestPermission();
                    if (permissionState === 'granted') {
                        window.addEventListener('deviceorientation', handleOrientation, true);
                    } else {
                        setPermissionStatus('denied');
                    }
                } catch (err) {
                    setPermissionStatus('denied');
                }
            } else if ('ondeviceorientation' in window) {
                window.addEventListener('deviceorientation', handleOrientation, true);
            } else {
                setPermissionStatus('unsupported');
            }
        };

        requestPermission();

        return () => {
            window.removeEventListener('deviceorientation', handleOrientation, true);
        };
    }, [isAssembled]);

    const handleDragStart = (e: DragEvent<HTMLDivElement>, part: CompassPart) => {
        e.dataTransfer.setData('text/plain', part);
    };

    const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleDrop = (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        const part = e.dataTransfer.getData('text/plain') as CompassPart;
        
        if (part === currentStep) {
            setAssembled(prev => ({ ...prev, [part]: true }));
            if (part === 'dial') setCurrentStep('needle');
            else if (part === 'needle') setCurrentStep('glass');
            else if (part === 'glass') setCurrentStep('complete');
        } else {
            setShakePart(part);
            setTimeout(() => setShakePart(null), 500);
        }
    };
    
    const getInstruction = () => {
        if (isAssembled) {
            switch(permissionStatus) {
                case 'idle': return '나침반을 활성화 하는 중...';
                case 'requesting': return '센서 권한을 요청하는 중...';
                case 'denied': return '오류: 센서 권한이 거부되었습니다.';
                case 'unsupported': return '오류: 이 기기에서는 나침반을 지원하지 않습니다.';
                case 'granted': return heading === null ? '기기 방향을 감지하는 중...' : `북쪽: ${Math.round(heading)}°`;
                default: return '조립 완료!';
            }
        }
        switch(currentStep) {
            case 'dial': return '가장 먼저, 다이얼을 끌어다 놓으세요.';
            case 'needle': return '좋아요! 이제 바늘을 조립하세요.';
            case 'glass': return '거의 다 됐어요. 유리를 덮어주세요.';
            default: return '';
        }
    };
    
    const style = `
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
        .animate-pop-in { animation: pop-in 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both; }
    `;

    return (
        <main className="bg-gray-800 text-white min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans relative overflow-hidden">
            <style>{style}</style>
            <button
                onClick={onGoHome}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-20"
                aria-label="닫기"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            
            <h1 className="text-3xl md:text-4xl mb-4 font-bold">나침반 조립</h1>
            <p className="text-gray-300 mb-8 h-6">{getInstruction()}</p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-4xl">
                <div
                    className="relative w-64 h-64 sm:w-80 sm:h-80"
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                >
                    <div className="w-full h-full bg-gray-700 rounded-full shadow-2xl flex items-center justify-center border-4 border-gray-600">
                        {/* Base a */}
                        <div className="w-10/12 h-10/12 bg-gray-800 rounded-full" />
                    </div>

                    {assembled.dial && (
                        <div className="absolute inset-0 flex items-center justify-center animate-pop-in">
                            <div className="relative w-full h-full">
                                {['N', 'E', 'S', 'W'].map((dir, i) => (
                                    <span key={dir} className="absolute w-full h-full text-center text-2xl font-bold text-gray-400" style={{ transform: `rotate(${i * 90}deg)`}}>
                                        <span style={{ display: 'inline-block', transform: `translateY(-110px) rotate(-${i * 90}deg)`}}>{dir}</span>
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {assembled.needle && (
                         <div className="absolute inset-0 flex items-center justify-center animate-pop-in transition-transform duration-200" style={{ transform: `rotate(${heading ?? 0}deg)` }}>
                            <svg width="200" height="200" viewBox="0 0 200 200" className="w-5/6 h-5/6 drop-shadow-lg">
                                <polygon points="100,0 120,100 100,200 80,100" fill="#e74c3c"/>
                                <polygon points="100,0 100,200 80,100" fill="#3498db"/>
                                <circle cx="100" cy="100" r="10" fill="#34495e"/>
                            </svg>
                        </div>
                    )}
                     
                    {assembled.glass && (
                        <div className="absolute inset-0 w-full h-full bg-blue-300/20 rounded-full border-2 border-white/20 animate-pop-in"></div>
                    )}
                </div>
                
                <div className="w-48 h-auto bg-gray-700/50 p-4 rounded-lg">
                    <h2 className="text-lg font-semibold mb-4 text-center">부품</h2>
                    <div className="space-y-4">
                        {!assembled.dial && (
                            <div draggable onDragStart={(e) => handleDragStart(e, 'dial')} className={`p-3 bg-gray-600 rounded-lg cursor-grab active:cursor-grabbing flex items-center gap-3 ${shakePart === 'dial' ? 'animate-shake' : ''}`}>
                                <svg width="24" height="24" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8a8 8 0 0 1-8 8z"/></svg>
                                <span>다이얼</span>
                            </div>
                        )}
                        {!assembled.needle && (
                            <div draggable onDragStart={(e) => handleDragStart(e, 'needle')} className={`p-3 bg-gray-600 rounded-lg cursor-grab active:cursor-grabbing flex items-center gap-3 ${shakePart === 'needle' ? 'animate-shake' : ''}`}>
                                <svg width="24" height="24" viewBox="0 0 100 100"><polygon points="50,0 60,50 50,100 40,50" fill="#e74c3c"/></svg>
                                <span>나침반 바늘</span>
                            </div>
                        )}
                        {!assembled.glass && (
                             <div draggable onDragStart={(e) => handleDragStart(e, 'glass')} className={`p-3 bg-gray-600 rounded-lg cursor-grab active:cursor-grabbing flex items-center gap-3 ${shakePart === 'glass' ? 'animate-shake' : ''}`}>
                                <svg width="24" height="24" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="#fff" strokeWidth="5"/></svg>
                                <span>보호 유리</span>
                            </div>
                        )}
                        {isAssembled && <p className="text-gray-400 text-center">조립 완료!</p>}
                    </div>
                </div>
            </div>
        </main>
    );
};

// Timer App Component
const TimerApp: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
    const [minutes, setMinutes] = useState('1');
    const [seconds, setSeconds] = useState('0');
    const [totalSeconds, setTotalSeconds] = useState(0);
    const [remainingSeconds, setRemainingSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const intervalRef = useRef<number | null>(null);

    useEffect(() => {
        if (isActive && remainingSeconds > 0) {
            intervalRef.current = window.setInterval(() => {
                setRemainingSeconds(rem => rem - 1);
            }, 1000);
        } else if (remainingSeconds === 0 && isActive) {
            setIsActive(false);
            if (intervalRef.current) clearInterval(intervalRef.current);
        }
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isActive, remainingSeconds]);

    const handleStart = () => {
        const mins = parseInt(minutes, 10) || 0;
        const secs = parseInt(seconds, 10) || 0;
        const total = mins * 60 + secs;
        if (total > 0) {
            setTotalSeconds(total);
            setRemainingSeconds(total);
            setIsActive(true);
        }
    };

    const handleReset = () => {
        setIsActive(false);
        setTotalSeconds(0);
        setRemainingSeconds(0);
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };

    const formatTime = (time: number) => {
        const mins = Math.floor(time / 60).toString().padStart(2, '0');
        const secs = (time % 60).toString().padStart(2, '0');
        return `${mins}:${secs}`;
    };

    const sandPercentage = totalSeconds > 0 ? (remainingSeconds / totalSeconds) * 100 : 100;

    const renderSetupScreen = () => (
        <div className="w-full max-w-sm text-center">
            <h1 className="text-3xl md:text-4xl text-gray-800 mb-8 font-bold">타이머 설정</h1>
            <div className="flex items-center justify-center gap-4 mb-8">
                <input
                    type="number"
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    className="w-24 p-3 text-2xl text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    min="0"
                    aria-label="분"
                />
                <span className="text-3xl font-bold text-gray-600">:</span>
                <input
                    type="number"
                    value={seconds}
                    onChange={(e) => setSeconds(e.target.value)}
                    className="w-24 p-3 text-2xl text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    min="0"
                    max="59"
                    aria-label="초"
                />
            </div>
            <button
                onClick={handleStart}
                className="px-10 py-4 bg-orange-500 text-white font-bold text-xl rounded-lg shadow-md hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-orange-500/50 transition-all duration-300"
            >
                시작
            </button>
        </div>
    );

    const renderTimerScreen = () => (
        <div className="flex flex-col items-center justify-center text-center">
            <div className="relative w-48 h-72 mb-8">
                {/* SVG for a more realistic hourglass */}
                 <svg className="w-full h-full" viewBox="0 0 100 160">
                    <defs>
                        <linearGradient id="sandGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" style={{stopColor: '#fde68a', stopOpacity: 1}} />
                            <stop offset="100%" style={{stopColor: '#facc15', stopOpacity: 1}} />
                        </linearGradient>
                         <clipPath id="upper-clip">
                             <path d="M 20 10 C 20 40, 80 40, 80 10 L 80 75 S 55 78, 50 80 S 20 75, 20 75 Z" />
                         </clipPath>
                         <clipPath id="lower-clip">
                            <path d="M 20 85 S 45 82, 50 80 S 80 85, 80 85 L 80 150 C 80 120, 20 120, 20 150 Z" />
                         </clipPath>
                    </defs>

                    {/* Frame */}
                    <path d="M 15 5 L 85 5" stroke="#854d0e" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 15 155 L 85 155" stroke="#854d0e" strokeWidth="4" strokeLinecap="round" />
                    <path d="M 15 5 L 15 155" stroke="#854d0e" strokeWidth="4" />
                    <path d="M 85 5 L 85 155" stroke="#854d0e" strokeWidth="4" />

                    {/* Glass */}
                    <path d="M 20 10 C 20 40, 80 40, 80 10 L 80 150 C 80 120, 20 120, 20 150 Z" fill="#f0f9ff" opacity="0.5" />
                     {/* Highlight */}
                    <path d="M 30 20 C 35 40, 40 40, 40 20" fill="white" opacity="0.7"/>

                     {/* Top sand */}
                     <g clipPath="url(#upper-clip)">
                         <rect x="15" y="10" width="70" fill="url(#sandGradient)" style={{ height: `${sandPercentage * 0.7}px`, transition: 'height 1s linear' }} />
                     </g>
                     
                     {/* Bottom sand */}
                     <g clipPath="url(#lower-clip)" >
                        <rect x="15" y="80" width="70" height="80" transform-origin="bottom" style={{ transform: `translateY(${(sandPercentage * 0.8)}px)`, transition: 'transform 1s linear' }} fill="url(#sandGradient)" />
                     </g>

                     {/* Falling sand */}
                     {isActive && remainingSeconds > 0 &&
                        <line x1="50" y1="75" x2="50" y2="85" stroke="#facc15" strokeWidth="2" className="animate-pulse" />
                     }
                 </svg>

            </div>
            <p className="text-5xl font-mono tracking-widest mb-8">
                {remainingSeconds > 0 ? formatTime(remainingSeconds) : '시간 종료!'}
            </p>
            <button
                onClick={handleReset}
                className="px-8 py-3 bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-500/50 transition-all duration-300"
            >
                초기화
            </button>
        </div>
    );

    return (
        <main className="bg-gray-100 min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans relative">
            <button
                onClick={onGoHome}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors z-10"
                aria-label="닫기"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            {totalSeconds > 0 ? renderTimerScreen() : renderSetupScreen()}
        </main>
    );
};

// Calendar App Component
const CalendarApp: React.FC<{ onGoHome: () => void }> = ({ onGoHome }) => {
    const [today] = useState(new Date());
    const [userInput, setUserInput] = useState('');
    const [savedDate, setSavedDate] = useState<number | null>(null);

    const year = today.getFullYear();
    const month = today.getMonth();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const dayOfWeek = ['일', '월', '화', '수', '목', '금', '토'][today.getDay()];

    const handleSave = () => {
        const inputDate = parseInt(userInput, 10);
        if (inputDate === today.getDate()) {
            setSavedDate(inputDate);
        } else {
            alert('날짜가 틀렸습니다!');
        }
        setUserInput('');
    };

    const days = [...Array(firstDayOfMonth).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
    const weekDays = ['일', '월', '화', '수', '목', '금', '토'];

    return (
        <main className="bg-gray-100 min-h-screen w-full flex flex-col items-center justify-center p-4 font-sans relative">
            <button
                onClick={onGoHome}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors z-10"
                aria-label="닫기"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>
            <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-lg">
                <h1 className="text-2xl font-bold text-center text-gray-800">{`${year}년 ${month + 1}월`}</h1>
                <div className="grid grid-cols-7 gap-2 my-4 text-center font-semibold text-gray-600">
                    {weekDays.map(day => <div key={day}>{day}</div>)}
                </div>
                <div className="grid grid-cols-7 gap-2">
                    {days.map((day, index) => (
                        <div key={index} className={`h-10 flex items-center justify-center rounded-full ${!day ? 'bg-transparent' : ''} ${savedDate === day ? 'bg-red-500 text-white' : 'text-gray-700'}`}>
                            {day}
                        </div>
                    ))}
                </div>
                <div className="mt-6 text-center">
                    <p className="text-lg text-gray-700 mb-4">힌트: 오늘은 <span className="font-bold text-blue-600">{dayOfWeek}요일</span>입니다.</p>
                    <div className="flex justify-center gap-2">
                         <input
                            type="number"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            placeholder="오늘 날짜는?"
                            className="w-40 p-2 text-center border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                            aria-label="오늘 날짜 입력"
                        />
                        <button
                            onClick={handleSave}
                            className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                        >
                            저장
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
};


// Home Screen Component
const HomeScreen: React.FC<{ onStartApp: (screen: Screen) => void }> = ({ onStartApp }) => {
  const apps = [
    { id: 'bigTextApp', label: '글씨', icon: (
      <div className="flex items-baseline text-white select-none">
          <span className="font-black text-6xl sm:text-7xl">A</span>
          <span className="font-bold text-4xl sm:text-5xl">a</span>
      </div>
    ), gradient: 'from-blue-500 to-blue-600' },
    { id: 'greetingsApp', label: '인사', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.255 12.555A9.002 9.002 0 0120.745 12.555" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 015.657 15.343" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3a9 9 0 00-5.657 15.343" />
      </svg>
    ), gradient: 'from-teal-500 to-cyan-600' },
    { id: 'rockPaperScissorsApp', label: '가위바위보', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="currentColor" viewBox="0 0 256 256">
          <path d="M224,96a48.05,48.05,0,0,0-48-48H152a48.05,48.05,0,0,0-48-48H80A48,48,0,0,0,32,96v64a48,48,0,0,0,48,48h24a48.05,48.05,0,0,0,48-48V136a8,8,0,0,0-16,0v24a32.09,32.09,0,0,1-32,32H80a32.09,32.09,0,0,1-32-32V96A32.09,32.09,0,0,1,80,64h24a32.09,32.09,0,0,1,32,32v56a8,8,0,0,0,16,0V112a32.09,32.09,0,0,1,32-32h24a32.09,32.09,0,0,1,32,32v40a8,8,0,0,0,16,0Z"></path>
      </svg>
    ), gradient: 'from-green-500 to-emerald-600' },
    { id: 'compassApp', label: '나침반', icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 17.657L6.343 6.343" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21L12 3" />
      </svg>
    ), gradient: 'from-purple-500 to-indigo-600' },
     { id: 'timerApp', label: '타이머', icon: (
       <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
         <path d="M 5 3 C 5 6, 19 6, 19 3" strokeWidth="2" strokeLinecap="round" />
         <path d="M 5 21 C 5 18, 19 18, 19 21" strokeWidth="2" strokeLinecap="round" />
         <path d="M 6 4 L 6 20" strokeWidth="2.5" strokeLinecap="round" />
         <path d="M 18 4 L 18 20" strokeWidth="2.5" strokeLinecap="round" />
         <path d="M 7 5 C 7 8, 17 8, 17 5 L 17 19 C 17 16, 7 16, 7 19 Z" fill="#fff" fillOpacity="0.3" />
       </svg>
    ), gradient: 'from-orange-500 to-amber-600' },
    { id: 'calendarApp', label: '달력', icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            <circle cx="12" cy="14" r="1.5" fill="currentColor" />
        </svg>
    ), gradient: 'from-red-500 to-pink-600' },
  ];

  return (
    <div className="bg-gray-50 min-h-screen w-full flex items-center justify-center p-4 font-sans">
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
        {apps.map(app => (
            <div key={app.id} className="text-center">
                <button
                    onClick={() => onStartApp(app.id as Screen)}
                    className={`group flex flex-col items-center justify-center w-28 h-28 sm:w-32 sm:h-32 bg-gradient-to-br ${app.gradient} rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-opacity-50`}
                    aria-label={`${app.label} 앱 시작하기`}
                >
                    {app.icon}
                </button>
                <p className="mt-4 text-xl font-semibold text-gray-700 select-none">{app.label}</p>
            </div>
        ))}
      </div>
    </div>
  );
};

// Main App component to switch between screens
const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  if (currentScreen === 'bigTextApp') {
    return <BigTextApp onGoHome={() => setCurrentScreen('home')} />;
  }
  
  if (currentScreen === 'greetingsApp') {
    return <GreetingsApp onGoHome={() => setCurrentScreen('home')} />;
  }
  
  if (currentScreen === 'rockPaperScissorsApp') {
    return <RockPaperScissorsApp onGoHome={() => setCurrentScreen('home')} />;
  }
  
  if (currentScreen === 'compassApp') {
    return <CompassApp onGoHome={() => setCurrentScreen('home')} />;
  }
  
  if (currentScreen === 'timerApp') {
    return <TimerApp onGoHome={() => setCurrentScreen('home')} />;
  }
  
  if (currentScreen === 'calendarApp') {
    return <CalendarApp onGoHome={() => setCurrentScreen('home')} />;
  }

  return <HomeScreen onStartApp={setCurrentScreen} />;
};

export default App;