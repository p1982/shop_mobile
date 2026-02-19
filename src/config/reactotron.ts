if (__DEV__) {
  import('reactotron-react-native').then(({ default: Reactotron }) => {
    Reactotron.configure({ name: 'SHOP' })
      .useReactNative({
        asyncStorage: false,
        networking: {
          ignoreUrls: /symbolicate|logs|localhost/,
        },
      })
      .connect();

    Reactotron.clear();
  });
}
