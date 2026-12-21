export const CounterCart = ({bgColor , Icon , title , textColor , counter} : {bgColor : string , Icon : React.ReactNode , title : string , textColor : string , counter : string}) => {
    return (
        <div className="flex h-40 w-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl p-4 ring-1 ring-black/5 sm:p-5" style={{backgroundColor: bgColor}}>
            <div className="flex min-w-0 items-center gap-2">
                {Icon}
                <h2 className="min-w-0 text-base font-semibold leading-6 text-slate-800">{title}</h2>
            </div>
            <div className="flex items-end justify-between gap-3">
                <span className="text-3xl font-bold tabular-nums text-slate-900">{counter}</span>
                <span className="h-1 w-12 shrink-0 rounded-full" style={{backgroundColor: textColor}} />
            </div>
        </div>
    )
}
