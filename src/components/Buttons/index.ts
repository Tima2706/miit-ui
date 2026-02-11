import MyButton from './Button.vue';

MyButton.install = (app: any) => {
  app.component('MyButton', MyButton);
};

export default MyButton;