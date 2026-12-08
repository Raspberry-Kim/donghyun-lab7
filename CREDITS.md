# 동현워™: 출처·이용 안내

동현워는 닌텐도 DS용 턴제 전술 게임 「Age of Empires: The Age of Kings」(2006)의 규칙 틀에서 영감을 받은 비상업적 취미 작품이다. Age of Empires는 Microsoft Corporation의 상표다. 동현워는 Microsoft, Majesco, Backbone Entertainment와 관계가 없고 그 회사들의 승인도 받지 않았다.

## 원작에서 가져온 것

- 병종·건물의 이름과 숫자(공격·방어·이동·사거리·식량·금 가격, 건물 방어·수입). 만든 사람이 가진 원작 NDS 판의 수치 기록을 읽고 아래 공개 해설과 맞대었다. 원작 파일과 그 일부는 이 저장소에 없다.
- 원작의 그래픽, 음악·효과음, 지도, 대사·시나리오는 한 점도 쓰지 않았다.

## 참고한 공개 해설

- Age of Empires 위키: [지형](https://ageofempires.fandom.com/wiki/Terrain_(Age_of_Empires:_The_Age_of_Kings)), [건물](https://ageofempires.fandom.com/wiki/Building_(Age_of_Empires:_The_Age_of_Kings)), [보병](https://ageofempires.fandom.com/wiki/Infantry_unit_(Age_of_Empires:_The_Age_of_Kings)), [궁수](https://ageofempires.fandom.com/wiki/Archer_unit_(Age_of_Empires:_The_Age_of_Kings)), [기병](https://ageofempires.fandom.com/wiki/Cavalry_unit_(Age_of_Empires:_The_Age_of_Kings)), [공성](https://ageofempires.fandom.com/wiki/Siege_unit_(Age_of_Empires:_The_Age_of_Kings)), [고유 병종](https://ageofempires.fandom.com/wiki/Unique_unit_(Age_of_Empires:_The_Age_of_Kings)), [용병](https://ageofempires.fandom.com/wiki/Mercenary_unit_(Age_of_Empires:_The_Age_of_Kings)), [영웅](https://ageofempires.fandom.com/wiki/Hero_unit_(Age_of_Empires:_The_Age_of_Kings)) (CC BY-SA, 사실 확인에만 썼고 글을 옮기지 않았다)
- [GameFAQs 해설](https://gamefaqs.gamespot.com/ds/927039-age-of-empires-the-age-of-kings/faqs/53389)
- [SuperCheats 공략](https://www.supercheats.com/nintendods/walkthroughs/ageofempirestheageofkings-walkthrough02.txt) (인구 한도 식, 연구 할인)

## 동현워가 새로 만든 것

- 지도 12종(7~12번은 원작 지도의 짜임만 참고해 새로 그렸고, 원작 지도의 칸 배치는 옮기지 않았다), 피해 근사식, 동현AI™의 판단 규칙, 모든 도트 그림(지형·건물·유닛), 동현랭 출전 규약, 예제, 문서.
- 동현랭 실행기(`src/donghyun.js`)는 [동현랭 저장소](https://github.com/Raspberry-Kim/donghyun-lang)의 v1.55을 고치지 않고 썼다.

## 승리 팡파르

- 선율은 에드워드 엘가의 「위풍당당 행진곡」 1번(Op. 39 No. 1, 1901년 작곡·출판)의 트리오 첫 줄이다. 악보는 공공 영역이다([IMSLP의 작품 면](https://imslp.org/wiki/Pomp_and_Circumstance_March_No.1,_Op.39_No.1_(Elgar,_Edward))).
- 녹음이나 연주 음원을 쓰지 않았다. 음높이와 박자를 `src/sfx.js`에 적고 브라우저에서 합성한다. 조는 마지막 재현부의 D장조이고 빠르기와 악기 배치는 동현워이 정했다.
- 음을 대조한 악보: [G Major Music Theory의 쉬운 편곡](https://gmajormusictheory.org/Freebies/Level4/4Pomp/4Pomp.pdf), [IMSLP의 피아노 편곡](https://s9.imslp.org/files/imglnks/usimg/b/b7/IMSLP833625-PMLP898174-Elgar_Nacar_Pomp_and_Circumstance_1.pdf), [Hymnary의 선율 기록](https://hymnary.org/tune/land_of_hope_and_glory_elgar).

## 이용 조건

- **앱 코드·문서·그림:** MIT ([LICENSE](LICENSE)). 저작권 © 2026 김동현. 이 라이선스는 원작의 이름·수치·상표에 대한 권리를 주지 않는다.
- **동현랭 실행기:** MIT ([licenses/DONGHYUN-MIT.txt](licenses/DONGHYUN-MIT.txt)).
- **글꼴:** Black Han Sans, Nanum Gothic Coding, Pretendard — SIL Open Font License 1.1 ([licenses](licenses/)).
- **띠의 ‘맅’ 글자:** 검은고딕에 없는 글자라, 같은 글꼴의 ㄹ·ㅣ·ㅌ 윤곽을 모아 만든 한 글자짜리 글꼴을 [동현맅](https://github.com/Raspberry-Kim/donghyun-lab25)에서 가져왔다(`fonts/DonghyunRit-Display.woff2`, SIL Open Font License 1.1).
