import { pick as mzPick, isRtl as mzIsRtl } from "@/i18n/locales";
import {
	FormField,
	FormItem,
	FormControl,
	FormMessage,
} from "@/components/ui/form";
import {
	Select,
	SelectTrigger,
	SelectValue,
	SelectContent,
	SelectItem,
} from "@/components/ui/select";

export function BookingTimeField({
	form,
	name = "time",
	id,
	placeholder,
	bookingHours = [],
	language = "en",
	className = "",
}) {
	const isAr = language === "ar";
	let justifyClass = mzIsRtl(language) ? "justify-end" : "justify-between";
	return (
		<FormField
			control={form.control}
			name={name}
			render={({ field }) => (
				<FormItem className={className}>
					<FormControl>
						<Select
							onValueChange={(id) => {
								const selected = bookingHours.find(
									(item) => String(item.id) === String(id)
								);
								field.onChange(
									selected ? { id: selected.id, name: selected.name } : null
								);
							}}
							value={field.value?.id ? String(field.value.id) : ""}
						>
							<SelectTrigger className={`w-full select-trigger ${justifyClass} px-2`} id={id || name}>
								<SelectValue
									placeholder={
										placeholder ||
										(mzPick(language, { ar: "اختر الوقت", en: "Select Time", fr: "Choisir l'horaire", tr: "Saat seçin", ur: "وقت منتخب کریں", ms: "Pilih Masa", ru: "Выберите время" }))
									}
								/>
							</SelectTrigger>
							<SelectContent>
								{bookingHours?.map((item) => (
									<SelectItem key={item.id} value={String(item.id)} className={justifyClass}>
										<span>{item.name}</span>
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</FormControl>
					<FormMessage />
				</FormItem>
			)}
		/>
	);
}
