import { useState } from "react";
import type { Docente } from "../model";

interface Props {
  action: (data: Docente) => void | Promise<void>;
}

type FormErrors = Partial<Record<keyof Docente, string>>;

const initialFormData: Docente = {
  name: "",
  email: "",
  phone: "",
  title: "",
  dedication: "",
  academic_area: "",
  years_experience: 0,
};

function DocenteForm({ action }: Props) {
  const [formData, setFormData] = useState<Docente>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const updateField = <K extends keyof Docente>(field: K, value: Docente[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSubmitMessage("");
  };

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.name.trim()) nextErrors.name = "El nombre es obligatorio.";
    if (!formData.email.trim()) {
      nextErrors.email = "El correo es obligatorio.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Ingresa un correo valido.";
    }

    if (!formData.phone.trim()) nextErrors.phone = "El telefono es obligatorio.";
    if (!formData.title.trim()) nextErrors.title = "El titulo es obligatorio.";
    if (!formData.dedication.trim()) nextErrors.dedication = "La dedicacion es obligatoria.";
    if (!formData.academic_area.trim()) nextErrors.academic_area = "El area academica es obligatoria.";
    if (!Number.isInteger(formData.years_experience) || formData.years_experience < 0) {
      nextErrors.years_experience = "Los anios de experiencia deben ser un entero mayor o igual a 0.";
    }

    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitMessage("Corrige los campos marcados antes de enviar.");
      return;
    }

    setIsSubmitting(true);
    try {
      await action({
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        title: formData.title.trim(),
        dedication: formData.dedication.trim(),
        academic_area: formData.academic_area.trim(),
      });
      setSubmitMessage("Docente guardado correctamente.");
      setFormData(initialFormData);
    } catch {
      setSubmitMessage("No se pudo guardar el docente. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="docente-form">
      <fieldset disabled={isSubmitting} className="docente-form__fieldset">
        <div className="docente-form__group">
          <label htmlFor="docente-name">Nombre</label>
          <input
            id="docente-name"
            type="text"
            placeholder="Nombre completo"
            value={formData.name}
            onChange={(e) => updateField("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            required
          />
          {errors.name ? <small className="docente-form__error">{errors.name}</small> : null}
        </div>

        <div className="docente-form__group">
          <label htmlFor="docente-email">Correo</label>
          <input
            id="docente-email"
            type="email"
            placeholder="correo@universidad.edu"
            value={formData.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            required
          />
          {errors.email ? <small className="docente-form__error">{errors.email}</small> : null}
        </div>

        <div className="docente-form__group">
          <label htmlFor="docente-phone">Telefono</label>
          <input
            id="docente-phone"
            type="tel"
            placeholder="3001234567"
            value={formData.phone}
            onChange={(e) => updateField("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            required
          />
          {errors.phone ? <small className="docente-form__error">{errors.phone}</small> : null}
        </div>

        <div className="docente-form__group">
          <label htmlFor="docente-title">Titulo</label>
          <input
            id="docente-title"
            type="text"
            placeholder="Magister, PhD..."
            value={formData.title}
            onChange={(e) => updateField("title", e.target.value)}
            aria-invalid={Boolean(errors.title)}
            required
          />
          {errors.title ? <small className="docente-form__error">{errors.title}</small> : null}
        </div>

        <div className="docente-form__group">
          <label htmlFor="docente-dedication">Dedicacion</label>
          <select
            id="docente-dedication"
            value={formData.dedication}
            onChange={(e) => updateField("dedication", e.target.value)}
            aria-invalid={Boolean(errors.dedication)}
            required
          >
            <option value="">Selecciona una opcion</option>
            <option value="Tiempo completo">Tiempo completo</option>
            <option value="Medio tiempo">Medio tiempo</option>
            <option value="Catedra">Catedra</option>
          </select>
          {errors.dedication ? <small className="docente-form__error">{errors.dedication}</small> : null}
        </div>

        <div className="docente-form__group">
          <label htmlFor="docente-academic-area">Area academica</label>
          <input
            id="docente-academic-area"
            type="text"
            placeholder="Ingenieria de software"
            value={formData.academic_area}
            onChange={(e) => updateField("academic_area", e.target.value)}
            aria-invalid={Boolean(errors.academic_area)}
            required
          />
          {errors.academic_area ? <small className="docente-form__error">{errors.academic_area}</small> : null}
        </div>

        <div className="docente-form__group">
          <label htmlFor="docente-years-exp">Anios de experiencia</label>
          <input
            id="docente-years-exp"
            type="number"
            min={0}
            step={1}
            placeholder="0"
            value={formData.years_experience}
            onChange={(e) => updateField("years_experience", Number(e.target.value))}
            aria-invalid={Boolean(errors.years_experience)}
            required
          />
          {errors.years_experience ? <small className="docente-form__error">{errors.years_experience}</small> : null}
        </div>

        <button type="submit" className="docente-form__button">{isSubmitting ? "Guardando..." : "Guardar docente"}</button>
        {submitMessage ? <p className="docente-form__message">{submitMessage}</p> : null}
      </fieldset>
    </form>
  );
}

export default DocenteForm;