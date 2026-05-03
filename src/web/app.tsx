import { Route, Switch } from "wouter";
import { Provider } from "./components/provider";
import { AgentFeedback } from "@runablehq/website-runtime";
import Dashboard from "./pages/dashboard";
import MicaChat from "./pages/mica-chat";
import CampaignsPage from "./pages/campaigns";
import CalendarPage from "./pages/calendar";
import PostsPage from "./pages/posts";
import IdeasPage from "./pages/ideas";
import SettingsPage from "./pages/settings";

function App() {
  return (
    <Provider>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/mica" component={MicaChat} />
        <Route path="/campaigns" component={CampaignsPage} />
        <Route path="/calendar" component={CalendarPage} />
        <Route path="/posts" component={PostsPage} />
        <Route path="/ideas" component={IdeasPage} />
        <Route path="/settings" component={SettingsPage} />
      </Switch>
      {import.meta.env.DEV && <AgentFeedback />}

    </Provider>
  );
}

export default App;
