export type RoomAssignment = {
  type: string
  room: string
  people: string[]
  note?: string
}

export type GroupAssignment = {
  division: '남성' | '여성'
  group: number
  people: string[]
}

export const roomAssignments: RoomAssignment[] = [
  { type: '게스트하우스', room: '매', people: ['이봄', '배서은', '이은형', '김한별', '허지연', '이소정', '최정연'] },
  { type: '게스트하우스', room: '난', people: ['최준', '이시언', '유이현', '김은휼', '이병운', '임강산', '김예담', '조이안', '한정겸', '최유성', '이로현', '김정한', '최지순', '김일웅'] },
  { type: '게스트하우스', room: '국', people: ['기은찬', '이시영', '김한결', '기은결', '조주안', '한유겸', '김연우', '최유솔', '김예호', '최영', '강하온', '이진수', '하민수', '한수녕'] },
  { type: '게스트하우스', room: '죽', people: ['이서린', '이유빈', '김지우', '이예안', '이로하', '강하엘', '안솔비', '김보현', '박은아', '장하늘'] },
  { type: '1층', room: '101호', people: ['공경표', '이광윤', '김현우', '유주환', '김도율'] },
  { type: '1층', room: '102호', people: [] },
  { type: '1층', room: '103호', people: [] },
  { type: '1층', room: '104호', people: ['이진규', '최경민', '구자익'] },
  { type: '1층', room: '105호', people: ['김건희', '전예진', '박호연', '김인정'] },
  { type: '1층', room: '106호', people: ['홍주희', '허은아', '이미라'] },
  { type: '1층', room: '107호', people: ['김윤미', '조은경', '이다움', '조이나'] },
  { type: '1층', room: '108호', people: ['문주영', '김선준', '김은준', '홍인경'] },
  { type: '1층', room: '109호', people: ['강이삭', '이혜림', '이현'] },
  { type: '1층', room: '110호', people: ['최병산', '윤다정', '최윤아', '최윤서'] },
  { type: '1층', room: '111호', people: ['강민서', '김준수', '김유하', '김세하'] },
  { type: '2층', room: '201호', people: ['김한길', '박지우', '김은우'] },
  { type: '2층', room: '202호', people: ['장예영', '김동현', '김태하'] },
  { type: '2층', room: '203호', people: ['이종민', '정민아', '이정우'] },
  { type: '2층', room: '204호', people: ['이건혁', '김유나', '이여울', '이휘현'] },
  { type: '2층', room: '205호', people: ['안준기', '김신국', '안노아', '안재아', '김해인'] },
  { type: '2층', room: '206호', people: ['여신애', '최강희', '정순복', '김숙경'] },
  { type: '2층', room: '207호', people: ['최혜진', '김재신', '황혜정', '여경애'] },
  { type: '2층', room: '208호', people: ['강화춘', '김숙희', '배영신', '김현희'] },
  { type: '2층', room: '209호', people: ['유재미', '조은실', '정선영', '박수연', '조미선'] },
  { type: '2층', room: '210호', people: ['김은하', '김현경', '박현진', '이다인'] },
  { type: '2층', room: '211호', people: ['권명재', '강학', '이혜정', '임가람'] },
  { type: '2층', room: '212호', people: ['이혜석', '김화진', '정미란', '박은영', '전유하'] },
  { type: '3층', room: '301호', people: ['전갑수', '지서진', '조영균', '김효찬'] },
  { type: '3층', room: '302호', people: ['김성열', '구자옥', '이효근', '이양천'] },
  { type: '3층', room: '303호', people: ['윤세진', '김형철', '하태권', '남철'] },
  { type: '3층', room: '304호', people: ['최동국', '한명호', '기호용', '이수영', '이병찬'] },
  { type: '3층', room: '305호', people: ['박정수', '배운기', '김현준', '배준우'] },
  { type: '3층', room: '306호', people: ['김신한', '조인희', '이정대', '박준형'] },
  { type: '3층', room: '307호', people: ['조성민', '이지훈', '황준영', '남동혁', '황재이'] },
  { type: '3층', room: '308호', people: ['강호민', '김병훈', '전민석', '편현장', '박재유', '김재인'] },
  { type: '3층', room: '309호', people: ['김정섭', '장용현', '신은재', '장하성'] },
  { type: '3층', room: '310호', people: ['김용훈', '김성현', '김기회', '김하람'] },
  { type: '3층', room: '311호', people: ['송하진', '고지현', '백승현', '김영식'] },
  { type: '3층', room: '312호', people: ['이화연', '장세준', '최인범', '한수찬'] },
  { type: '4층', room: '401호', people: ['최상아', '김상휘', '박세영', '오한나', '김재하'] },
  { type: '4층', room: '402호', people: ['정수원', '임선영', '현노아', '유이레'] },
  { type: '4층', room: '403호', people: ['이승민', '이다래', '양혜지', '김태영', '황아인'] },
  { type: '4층', room: '404호', people: ['김주연', '노연경', '여시윤', '김설', '최우주'] },
  { type: '4층', room: '405호', people: ['김다혜', '이은남', '김미래', '박주은', '김서하'] },
  { type: '4층', room: '406호', people: ['정신혜', '전해정', '원가영', '김경은', '이시호', '고은서'] },
  { type: '4층', room: '407호', people: ['고효정', '안수아', '고혜림', '권하은'] },
  { type: '4층', room: '408호', people: ['차영선', '최인애', '김혜윤', '이서영', '구윤서'] },
  { type: '4층', room: '409호', people: ['안민주', '하연수', '김해나', '이수진'] },
  { type: '4층', room: '410호', people: ['김다윗', '이동현', '고선엽', '구본우'] },
  { type: '4층', room: '411호', people: ['유한밀', '김의현', '남현우', '박재운'] },
  { type: '4층', room: '412호', people: ['유영민', '윤홍준', '안현진', '유연우'] },
  { type: '4층', room: '413호', people: ['김형원', '강선규'], note: '주강사실' },
]

export const groupAssignments: GroupAssignment[] = [
  { division: '남성', group: 1, people: ['전갑수', '지서진', '조영균', '김효찬'] },
  { division: '남성', group: 2, people: ['김성열', '구자옥', '이효근', '이양천'] },
  { division: '남성', group: 3, people: ['윤세진', '김형철', '하태권', '남철'] },
  { division: '남성', group: 4, people: ['최동국', '한명호', '기호용', '이수영'] },
  { division: '남성', group: 5, people: ['공경표', '이광윤', '김현우', '유주환'] },
  { division: '남성', group: 6, people: ['박정수', '배운기', '김현준', '최병산'] },
  { division: '남성', group: 7, people: ['김신한', '조인희', '이정대', '박준형'] },
  { division: '남성', group: 8, people: ['조성민', '이지훈', '황준영', '김한길', '남동혁'] },
  { division: '남성', group: 9, people: ['강호민', '전민석', '김병훈', '편현장', '박재유'] },
  { division: '남성', group: 10, people: ['김정섭', '장용현', '이종민', '안준기', '신은재'] },
  { division: '남성', group: 11, people: ['김용훈', '김동현', '김성현', '김다윗', '강이삭'] },
  { division: '남성', group: 12, people: ['송하진', '고지현', '김준수', '백승현', '김영식'] },
  { division: '남성', group: 13, people: ['이화연', '장세준', '최인범', '한수찬'] },
  { division: '남성', group: 14, people: ['김기회', '이동현', '고선엽', '구본우'] },
  { division: '남성', group: 15, people: ['이건혁', '유한밀', '김의현', '박재운', '남현우'] },
  { division: '남성', group: 16, people: ['유영민', '유연우', '윤홍준', '안현진'] },
  { division: '여성', group: 1, people: ['여신애', '최강희', '정순복', '김숙경'] },
  { division: '여성', group: 2, people: ['최혜진', '김재신', '황혜정', '여경애'] },
  { division: '여성', group: 3, people: ['강화춘', '김숙희', '배영신', '김현희'] },
  { division: '여성', group: 4, people: ['유재미', '조은실', '정선영', '박수연', '조미선'] },
  { division: '여성', group: 5, people: ['김은하', '김현경', '윤다정', '박현진'] },
  { division: '여성', group: 6, people: ['권명재', '강학', '박지우', '이혜정'] },
  { division: '여성', group: 7, people: ['이혜석', '김화진', '정미란', '박은영'] },
  { division: '여성', group: 8, people: ['문주영', '최상아', '김상휘', '박세영', '오한나'] },
  { division: '여성', group: 9, people: ['정수원', '임선영', '현노아', '장예영'] },
  { division: '여성', group: 10, people: ['이승민', '이다래', '양혜지', '김태영'] },
  { division: '여성', group: 11, people: ['김주연', '노연경', '이혜림', '여시윤', '정민아'] },
  { division: '여성', group: 12, people: ['김다혜', '강민서', '이은남', '김미래'] },
  { division: '여성', group: 13, people: ['김유나', '정신혜', '전해정', '원가영', '김경은', '이시호'] },
  { division: '여성', group: 14, people: ['고효정', '고혜림', '안수아', '권하은'] },
  { division: '여성', group: 15, people: ['차영선', '김혜윤', '최인애', '이서영', '구윤서'] },
  { division: '여성', group: 16, people: ['안민주', '이수진', '하연수', '김해나'] },
]

export function findRoomByName(name: string) {
  return roomAssignments.find((room) => room.people.includes(name)) ?? null
}

export function findGroupByName(name: string) {
  return groupAssignments.find((group) => group.people.includes(name)) ?? null
}
