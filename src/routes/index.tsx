import { createFileRoute } from "@tanstack/react-router";
import {
	Route as RouteIcon,
	Server,
	Shield,
	Sparkles,
	Waves,
	Zap,
} from "lucide-react";

export const Route = createFileRoute("/")({ component: App });

function App() {
	return (
		<div>
			<RouteIcon className="size-5" />
			<Server />
			<Shield />
			<Sparkles />
			<Waves />
			<Zap />
		</div>
	);
}
