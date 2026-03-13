const mockData = {
  trips: [
    {
      id: 1,
      title: "제주도 감성 여행",
      city: "제주",
      startDate: "2026.04.10",
      endDate: "2026.04.13",
      status: "active",
      image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      title: "도쿄 맛집 탐방",
      city: "도쿄",
      startDate: "2026.05.20",
      endDate: "2026.05.24",
      status: "planned",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=400&q=80"
    }
  ],
  recommendedTrips: [
    { title: "파리 낭만 여행", city: "파리", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=400&q=80" },
    { title: "뉴욕 도시 탐험", city: "뉴욕", image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=400&q=80" }
  ],
  todaySchedule: [
    { id: 101, name: "함덕 해수욕장", type: "tour", time: "10:00", image: "https://images.unsplash.com/photo-1590424748043-4dc975bbbd80?auto=format&fit=crop&w=200&q=80" },
    { id: 102, name: "델문도 카페", type: "cafe", time: "11:30", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=200&q=80" },
    { id: 103, name: "동문재래시장", type: "tour", time: "14:00", image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=200&q=80" }
  ],
  countries: [
    "대한민국", "일본", "중국", "미국", "영국", "프랑스", "독일", "이탈리아", "캐나다", "호주", "베트남", "태국",
    "세네갈", "세르비아", "세이셸", "세인트루시아", "세인트빈센트 그레나딘", "세인트키츠 네비스",
    "싱가포르", "스페인", "스위스", "스웨덴", "네덜란드", "벨기에", "오스트리아", "그리스", "튀르키예",
    "브라질", "아르헨티나", "멕시코", "이집트", "남아프리카 공화국", "인도", "인도네시아", "필리핀", "말레이시아",
    "서울", "부산", "거제", "제주", "경주", "인천", "대구", "광주", "대전", "울산",
    "도쿄", "오사카", "나라", "후쿠오카", "삿포로", "교토", "요코하마", "나고야", "오키나와",
    "파리", "뉴욕", "런던", "로마", "바르셀로나", "암스테르담", "시드니", "두바이", "발리"
  ]
};

console.log("TripFlow Mock Data Loaded");
