const form = document.querySelector('#fortune-form');
const result = document.querySelector('#result');
const themes = [
  { keyword:'새로운 시작', title:'익숙한 곳을 벗어나, 나만의 가능성을 발견하는 해', overview:'2027년은 새로운 선택지에 마음이 움직이기 쉬운 시기예요. 처음부터 완벽한 답을 찾기보다 작은 호기심을 따라가 보세요. 낯선 경험이 다음 장면의 실마리가 될 수 있어요.', work:'미뤄둔 배움이나 프로젝트를 작게 시작해 보세요. 결과를 서두르기보다 꾸준히 쌓는 과정에서 나만의 강점이 선명해질 거예요.', love:'새로운 만남에서는 편안한 속도를 지켜보세요. 좋아하는 것을 솔직하게 나눌 때 뜻밖의 공감이 찾아올 수 있어요.', tip:'완벽한 준비보다 작은 첫걸음이 더 많은 것을 알려줘요.' },
  { keyword:'나만의 균형', title:'잘하고 싶은 마음에, 나를 돌보는 여유를 더하는 해', overview:'2027년에는 열심히 나아가는 것만큼 잠시 멈춰 나를 살피는 시간이 소중해요. 해야 할 일과 하고 싶은 일 사이에 나만의 간격을 만들어 보세요.', work:'목표를 잘게 나누고 우선순위를 정하면 에너지를 오래 쓸 수 있어요. 모든 것을 혼자 해내려 하기보다 필요한 순간에 도움을 청해 보세요.', love:'가까운 사람에게도 나의 마음과 필요한 거리를 말해 주세요. 서로의 속도를 존중하는 대화가 관계를 한결 편안하게 만들어요.', tip:'쉬어가는 시간도 앞으로 나아가는 과정의 일부예요.' },
  { keyword:'단단한 성장', title:'작은 꾸준함이 모여, 나다운 확신이 되는 해', overview:'2027년은 눈에 띄는 변화보다 매일의 작은 선택이 빛을 발하는 해예요. 이미 해온 것들을 돌아보면 생각보다 멀리 와 있다는 걸 발견할 수 있어요.', work:'지금까지 쌓아온 경험을 정리하고 한 단계 깊게 파고들어 보세요. 익숙한 일을 새로운 방식으로 해보는 것도 좋은 자극이 될 거예요.', love:'거창한 표현보다 자주 건네는 안부가 마음을 이어줘요. 소중한 사람과 함께하는 평범한 시간을 충분히 누려보세요.', tip:'어제보다 조금 나아진 나를 발견하는 것으로 충분해요.' },
  { keyword:'빛나는 연결', title:'좋은 만남과 대화가 새로운 길을 열어주는 해', overview:'2027년에는 사람들과 주고받는 이야기에 특별한 힌트가 숨어 있어요. 마음이 가는 곳에서 가볍게 대화를 시작해 보세요. 새로운 관점이 일상을 넓혀줄 수 있어요.', work:'혼자 고민하던 아이디어를 믿을 수 있는 사람과 나눠 보세요. 서로 다른 관점이 만나 생각하지 못한 가능성을 발견할 수 있어요.', love:'기대하는 마음을 추측하기보다 다정하게 표현해 보세요. 상대의 이야기를 여유롭게 듣는 시간이 더 깊은 신뢰로 이어질 거예요.', tip:'좋은 인연은 나를 있는 그대로 보여줄 때 시작돼요.' }
];
const personalities = {
  E:'사람들과 에너지를 나누는 당신은', I:'혼자만의 시간에서 에너지를 채우는 당신은',
  S:'눈앞의 구체적인 가능성을 살피는 강점이 있어요.', N:'새로운 의미와 가능성을 발견하는 강점이 있어요.',
  T:'결정할 때는 나만의 기준을 차분히 살펴보세요.', F:'결정할 때는 내 마음과 주변의 마음을 함께 살펴보세요.',
  J:'여유를 담은 계획이 든든한 길잡이가 될 거예요.', P:'변화에 열린 태도가 뜻밖의 기회를 만들어 줄 거예요.'
};
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const birth = String(data.get('birthdate'));
  const [year, month, day] = birth.split('-').map(Number);
  const birthtime = String(data.get('birthtime') || '');
  const [hour = 0, minute = 0] = birthtime ? birthtime.split(':').map(Number) : [];
  const mbti = String(data.get('mbti')); 
  const gender = String(data.get('gender'));
  const index = (year + month * 3 + day + mbti.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) + (gender === '여성' ? 1 : 2) + (birthtime ? Math.floor((hour + 1) / 2) + minute : 0)) % themes.length;
  const theme = themes[index];
  document.querySelector('#result-keyword').textContent = theme.keyword;
  document.querySelector('#result-title').textContent = theme.title;
  document.querySelector('#result-profile').textContent = `${year}.${String(month).padStart(2,'0')}.${String(day).padStart(2,'0')} · ${birthtime ? `출생 ${birthtime}` : '출생시간 미입력'} · ${gender} · ${mbti}`;
  document.querySelector('#result-overview').textContent = `${theme.overview} ${personalities[mbti[0]]} ${personalities[mbti[1]]}`;
  document.querySelector('#result-work').textContent = `${theme.work} ${personalities[mbti[3]]}`;
  document.querySelector('#result-love').textContent = `${theme.love} ${personalities[mbti[2]]}`;
  document.querySelector('#result-tip').textContent = theme.tip;
  result.hidden = false;
  result.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start' });
  result.focus({preventScroll:true});
});
document.querySelector('#edit-button').addEventListener('click', () => {
  document.querySelector('#reading-form').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  document.querySelector('#birthdate').focus({preventScroll:true});
});
