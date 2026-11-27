export default function Input({ref, label, textarea, ...props}){
    return(
        <p className="flex flex-col gap-1 my-4">
            <label className="text-sm uppercase text-gray-500">{label}</label>
            {textarea ? <textarea ref={ref} className="p-1 border border-gray-400 rounded-md" {...props} /> : <input ref={ref} className="rounded-md border border-gray-400"  {...props} />}
        </p>
    )
}