import { IInputs, IOutputs } from "./generated/ManifestTypes";

export class EquipmentStatus implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private statusElement!: HTMLSpanElement;

    public init(
        _context: ComponentFramework.Context<IInputs>,
        _notifyOutputChanged: () => void,
        _state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this.statusElement = document.createElement("span");
        this.statusElement.className = "equipment-status equipment-status--unknown";
        this.statusElement.setAttribute("role", "status");
        container.appendChild(this.statusElement);
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        const status = context.parameters.status;
        const value = status.raw;
        const fallbackLabel = status.formatted?.trim();
        const states: Record<number, { label: string; className: string }> = {
            311050000: { label: "Available", className: "available" },
            311050001: { label: "On loan", className: "on-loan" },
            311050002: { label: "Retired", className: "retired" }
        };
        const state = value === null ? undefined : states[value];

        this.statusElement.className = `equipment-status equipment-status--${state?.className ?? "unknown"}`;
        this.statusElement.textContent = state?.label ?? fallbackLabel ?? "No status";
        this.statusElement.setAttribute("aria-label", `Equipment status: ${this.statusElement.textContent}`);
    }

    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        this.statusElement.remove();
    }
}
