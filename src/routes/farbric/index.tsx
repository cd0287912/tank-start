import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/farbric/")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{
				title: "Tank Star - Farbric",
			},
		],
	}),
});

function RouteComponent() {
	return <div>Hello "/farbric/"!</div>;
}
