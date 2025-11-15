const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({

  shared: {  
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    // Add further packages you don't need at runtime
  ],

  exposes: { 
    './AppActions': './src/app/state/actions.ts', 
    './AppSelectors': './src/app/state/selectors.ts',
    './EventBus': './src/app/shared/event-bus.ts'
  }

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0
  
});
