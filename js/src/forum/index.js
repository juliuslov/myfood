import app from 'flarum/forum/app';

export { default as extend } from './extend';

app.initializers.add('juliusisnya/food', () => {
  console.log('[juliusisnya/food] Hello, forum!');
});
