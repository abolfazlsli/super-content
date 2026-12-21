import { FieldsBox } from "../../../components/layouts/fildsbox/fildsbox"

export default function Page() {
    
    return (
        <section className="min-h-full w-full min-w-0 rounded-3xl bg-white p-4 md:p-5">
            <h1 className="mb-5 text-xl font-bold text-slate-800">افزودن محتوا</h1>
            <FieldsBox />
        </section>
    )
}
