const prepare = document.getElementById('prepareBtn');
prepare.addEventListener('click', () => {
  const title = document.getElementById('storyTitle').value.trim();
  const story = document.getElementById('story').value.trim();
  const style = document.getElementById('style').value;
  const voice = document.getElementById('voice').value;
  const notice = document.getElementById('notice');
  if (!title || !story) {
    notice.textContent = 'कृपया व्हिडिओचे नाव आणि हिंदी कथा लिहा.';
    return;
  }
  notice.textContent = 'तुमचा Story Brief तयार आहे! पुढील टप्प्यात AI story आणि video generation जोडले जाईल. शैली: ' + style + ' | आवाज: ' + voice;
});
document.getElementById('loginBtn').addEventListener('click', () => alert('Login system will be connected in the next development step.'));
document.getElementById('subscribeBtn').addEventListener('click', () => alert('Payment checkout will be enabled after payment gateway setup. No payment is collected in this preview.'));
