import './style.css';
import { birthdayView, drawView, homeView, resultView, type Navigate } from './ui/views';

const app = document.getElementById('app')!;

const go: Navigate = (hash, replace = false) => {
  if (replace) location.replace(hash);
  else location.hash = hash;
};

function route() {
  const [path, query = ''] = location.hash.replace(/^#/, '').split('?');
  const params = new URLSearchParams(query);
  const parts = path.split('/').filter(Boolean);
  window.scrollTo({ top: 0 });

  const kin = Number(parts[1]);
  const validKin = Number.isInteger(kin) && kin >= 1 && kin <= 260;

  switch (parts[0]) {
    case 'birthday':
      return birthdayView(app, go);
    case 'draw':
      return drawView(app, go, params);
    case 'kin':
      return validKin ? resultView(app, go, 'kin', kin, params) : go('#/birthday', true);
    case 'today':
      return validKin ? resultView(app, go, 'today', kin, params) : go('#/draw', true);
    default:
      return homeView(app, go);
  }
}

window.addEventListener('hashchange', route);
route();
