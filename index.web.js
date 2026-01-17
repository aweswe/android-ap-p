import { AppRegistry, Platform } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

// Inject styles for icons if needed (e.g. vector icons)
// For now, simple registration
AppRegistry.registerComponent(appName, () => App);

AppRegistry.runApplication(appName, {
    initialProps: {},
    rootTag: document.getElementById('root'),
});
