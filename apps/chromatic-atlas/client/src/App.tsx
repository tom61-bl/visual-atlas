/** 颜料档案室设计契约：颜色通过比较被理解，功能应服务于观察。 */
import { Route, Switch } from "wouter";
import Home from "@/pages/Home";
import Learn from "@/pages/Learn";
import Contribute from "@/pages/Contribute";
import NotFound from "@/pages/NotFound";

export default function App() {
  return <Switch><Route path="/" component={Home} /><Route path="/learn" component={Learn} /><Route path="/contribute" component={Contribute} /><Route component={NotFound} /></Switch>;
}
