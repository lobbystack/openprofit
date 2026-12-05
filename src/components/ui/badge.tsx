import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// Small label, 20px, 12px type, no shadow. `outline` is the quiet default on
// cards; `positive` marks something OpenProfit does for the user.
const badgeVariants = cva(
	"inline-flex h-5 w-fit shrink-0 items-center gap-1 rounded-[6px] border px-1.5 text-[12px] whitespace-nowrap [&>svg]:pointer-events-none [&>svg]:size-3",
	{
		variants: {
			variant: {
				default: "border-transparent bg-ink text-paper",
				secondary: "border-transparent bg-surface-2 text-ink-2",
				outline: "border-line text-text-2",
				positive: "border-transparent bg-positive-bg text-positive",
			},
		},
		defaultVariants: {
			variant: "outline",
		},
	},
);

function Badge({
	className,
	variant = "outline",
	render,
	...props
}: useRender.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
	return useRender({
		defaultTagName: "span",
		props: mergeProps<"span">(
			{ className: cn(badgeVariants({ variant }), className) },
			props,
		),
		render,
		state: { slot: "badge", variant },
	});
}

export { Badge, badgeVariants };
