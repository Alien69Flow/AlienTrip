import { Map, List, LayoutGrid, Wallet } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export type ViewMode = "list" | "map" | "split";

interface FilterBarProps {
  viewMode: ViewMode;
  onViewChange: (value: ViewMode) => void;
  resultCount: number;
  onSortChange: (value: string) => void;
  maxDailyBudget?: number;
  onDailyBudgetChange?: (value: number | null) => void;
}

export const FilterBar = ({ viewMode, onViewChange, resultCount, onSortChange, maxDailyBudget, onDailyBudgetChange }: FilterBarProps) => {
  const [budget, setBudget] = useState<number | null>(null);

  const applyBudget = (v: number) => {
    setBudget(v);
    onDailyBudgetChange?.(v >= (maxDailyBudget ?? 0) ? null : v);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 glass p-2 px-4 rounded-xl">
      <div className="text-sm text-muted-foreground">
        Mostrando <span className="font-bold text-foreground">{resultCount}</span> resultados
      </div>

      {typeof maxDailyBudget === "number" && (
        <div className="flex items-center gap-2.5 w-full sm:w-auto min-w-[200px]">
          <Wallet size={15} className="text-gold shrink-0" />
          <input
            type="range"
            min={0}
            max={maxDailyBudget}
            step={5}
            value={budget ?? maxDailyBudget}
            onChange={(e) => applyBudget(parseFloat(e.target.value))}
            className="w-full accent-gold"
            aria-label="Presupuesto máximo por día"
          />
          <span className="text-xs font-medium text-foreground shrink-0 w-16 text-right">
            {budget != null && budget < maxDailyBudget ? `≤ ${budget}€/día` : "Sin límite"}
          </span>
        </div>
      )}

      <div className="flex items-center gap-4 w-full sm:w-auto">
        <Select onValueChange={onSortChange} defaultValue="recommended">
          <SelectTrigger className="w-[180px] bg-background/50 border-none h-9">
            <SelectValue placeholder="Ordenar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recommended">Recomendados</SelectItem>
            <SelectItem value="price-asc">Precio: menor a mayor</SelectItem>
            <SelectItem value="price-desc">Precio: mayor a menor</SelectItem>
            <SelectItem value="rating">Mejor valorados</SelectItem>
          </SelectContent>
        </Select>

        <ToggleGroup type="single" value={viewMode} onValueChange={(v) => v && onViewChange(v as ViewMode)} className="bg-background/50 rounded-lg p-1">
          <ToggleGroupItem value="list" aria-label="Vista lista" className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
            <List size={18} />
          </ToggleGroupItem>
          <ToggleGroupItem value="split" aria-label="Vista dividida" className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground hidden md:flex">
            <LayoutGrid size={18} />
          </ToggleGroupItem>
          <ToggleGroupItem value="map" aria-label="Vista mapa" className="data-[state=on]:bg-primary data-[state=on]:text-primary-foreground">
            <Map size={18} />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  );
};
