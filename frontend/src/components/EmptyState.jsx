import Icon from "./Icon";

function EmptyState({ icon = "shield", title, description }) {
  return (
    <div className="flex min-h-80 items-center justify-center rounded-3xl border border-dashed border-slate-700/70 bg-slate-950/20 p-8 text-center">
      <div>
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-slate-500">
          <Icon name={icon} className="h-8 w-8" />
        </div>
        <h3 className="font-semibold text-slate-200">{title}</h3>
        <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </div>
  );
}

export default EmptyState;
