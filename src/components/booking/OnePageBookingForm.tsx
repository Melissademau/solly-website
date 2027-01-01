'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import { useBooking, getExperienceLabel, ExperienceId } from '@/context/BookingContext';

const carts: { id: ExperienceId; label: string }[] = [
  { id: 'mini-pancakes', label: 'Mini pancakes' },
  { id: 'croffles', label: 'Croffles' },
  { id: 'cake-bar', label: 'Gâteaux' },
  { id: 'barbe-a-papa', label: 'Barbe à papa' },
  { id: 'boissons', label: 'Boissons' },
  { id: 'mini-pizza', label: 'Mini pizzas' },
  { id: 'salades', label: 'Salades' },
  { id: 'glaces', label: 'Glaces' },
];
const occasions = ['Mariage', 'Anniversaire', 'Événement d’entreprise', 'Événement privé', 'Autre'];
const extras = ['Habillage du chariot', 'Packaging personnalisé', 'Plusieurs chariots'];

export function OnePageBookingForm() {
  const { formData, setFormData } = useBooking();
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [error, setError] = useState('');
  const [readyToSend, setReadyToSend] = useState(false);
  const guests = typeof formData.guestCount === 'number' ? Math.max(10, formData.guestCount) : 10;

  const selectCart = (id: ExperienceId) => {
    setReadyToSend(false);
    setFormData(prev => {
      const current = prev.selectedExperiences;
      const next = current.includes(id)
        ? current.length > 1 ? current.filter(x => x !== id) : current
        : [...current, id];
      return { ...prev, selectedExperiences: next };
    });
  };

  const setField = (field: 'firstName' | 'phone' | 'eventDate' | 'eventTime' | 'address' | 'message', value: string) => {
    setReadyToSend(false);
    setError('');
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const makeWhatsAppUrl = () => {
    const number = `${formData.countryCode || '+221'} ${formData.phone.trim()}`;
    const selections = formData.selectedExperiences.map(id => getExperienceLabel(id)).join(', ');
    const lines = [
      'Bonjour Solly ! Je souhaite demander un devis pour une prestation événementielle.',
      '',
      `Chariot(s) / bar(s) : ${selections}`,
      `Nombre d’invités : ${guests}`,
      `Occasion : ${formData.eventType || 'À définir'}`,
      `Date : ${formData.eventDate || 'À définir'}`,
      `Heure : ${formData.eventTime || 'À définir'}`,
      `Lieu : ${formData.address || 'À définir'}`,
      `Extras : ${selectedExtras.length ? selectedExtras.join(', ') : 'Aucun précisé'}`,
      '',
      `Nom : ${formData.firstName.trim()}`,
      `WhatsApp : ${number}`,
      `Précisions : ${formData.message.trim() || 'Aucune'}`,
      '',
      'Je comprends que les frais de déplacement sont facturés séparément et varient selon le lieu.',
      'Merci de me confirmer la disponibilité et de me proposer un devis. La réservation reste à confirmer.',
    ];
    return `https://wa.me/221776900458?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSend = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const digits = formData.phone.replace(/\D/g, '');
    if (!formData.firstName.trim() || digits.length < 7 || digits.length > 15 || !formData.eventDate || !formData.address.trim()) {
      setError('Merci de remplir votre nom, un numéro WhatsApp valide, la date et le lieu de votre événement.');
      return;
    }
    setError('');
    setReadyToSend(true);
    window.open(makeWhatsAppUrl(), '_blank', 'noopener,noreferrer');
  };

  const pill = (active: boolean) => `rounded-full border px-4 py-2.5 text-[12px] font-semibold transition-colors sm:text-[13px] ${active ? 'border-[#1D191B] bg-[#1D191B] text-white' : 'border-[#E6DDE0] bg-white text-[#292527] hover:border-[#F3A3C9]'}`;
  const inputStyle = 'min-h-12 w-full rounded-[15px] border border-[#E8E0E2] bg-[#FBF9F8] px-4 py-3 text-sm text-[#242124] outline-none transition-colors focus:border-[#DE1B52] focus:ring-2 focus:ring-[#F3A3C9]/25';

  return (
    <form onSubmit={handleSend} className="grid overflow-hidden rounded-[26px] border border-[#EAE2E5] bg-white shadow-[0_8px_28px_rgba(27,20,20,0.05)] lg:grid-cols-2">
      <div className="bg-gradient-to-br from-[#FFF0F7] via-[#FFFAFC] to-white px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-11">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1D191B] text-xs font-bold text-white">1</span>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em]">Combien d’invités ?</h3>
        </div>
        <div className="mt-4 flex items-baseline gap-2 pl-1">
          <span className="font-display text-[58px] font-bold leading-none tracking-[-0.05em] text-[#1D191B] sm:text-[70px]">{guests}</span>
          <span className="text-sm font-bold text-[#766C70]">invités</span>
        </div>
        <input aria-label="Nombre d’invités" className="mt-6 w-full accent-[#DE1B52]" type="range" min="10" max="400" step="5" value={guests} onChange={e => setFormData(prev => ({...prev, guestCount: Number(e.target.value)}))}/>
        <div className="mt-1 flex justify-between text-[11px] font-semibold text-[#71676A]"><span>10</span><span>100</span><span>200</span><span>300</span><span>400</span></div>

        <div className="mt-9 flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1D191B] text-xs font-bold text-white">2</span>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em]">Quel chariot ou bar ?</h3>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {carts.map(cart => <button key={cart.id} type="button" className={pill(formData.selectedExperiences.includes(cart.id))} onClick={() => selectCart(cart.id)}>{cart.label}</button>)}
        </div>
        <p className="mt-3 text-xs text-[#81767A]">Vous pouvez sélectionner plusieurs chariots.</p>
        <h4 className="mt-7 mb-3 text-sm font-bold">Pour quelle occasion ?</h4>
        <div className="flex flex-wrap gap-2">
          {occasions.map(label => <button key={label} type="button" className={pill(formData.eventType===label)} onClick={() => setFormData(prev=>({...prev,eventType:label}))}>{label}</button>)}
        </div>
        <h4 className="mt-7 mb-3 text-sm font-bold">Options supplémentaires</h4>
        <div className="flex flex-wrap gap-2">
          {extras.map(label => <button key={label} type="button" className={pill(selectedExtras.includes(label))} onClick={() => setSelectedExtras(prev=>prev.includes(label)?prev.filter(x=>x!==label):[...prev,label])}>{label}</button>)}
        </div>
        <div className="mt-8 rounded-[20px] bg-[#1D191B] p-5 text-white">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F3A3C9]">Votre sélection Solly</p>
          <p className="mt-3 text-[17px] font-semibold leading-6">{formData.selectedExperiences.map(getExperienceLabel).join(' + ')} · {guests} invités</p>
          <p className="mt-2 text-[13px] leading-6 text-white/75">Une prestation avec chariot et service par notre équipe, à adapter à votre événement.</p>
          {selectedExtras.length>0 && <p className="mt-2 text-xs text-[#F3A3C9]">{selectedExtras.join(' · ')}</p>}
          <p className="mt-3 text-[12px] leading-5 text-white/70">Déplacement payant, tarif variable selon le lieu. Devis et disponibilité à confirmer.</p>
        </div>
      </div>

      <div className="border-t border-[#EAE2E5] px-5 py-7 sm:px-8 sm:py-9 lg:border-l lg:border-t-0 lg:px-10 lg:py-11">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1D191B] text-xs font-bold text-white">3</span>
          <h3 className="text-[17px] font-semibold tracking-[-0.02em]">Vos coordonnées</h3>
        </div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          <label className="block text-[13px] font-semibold">Votre nom *
            <input required autoComplete="name" className={`${inputStyle} mt-2`} placeholder="Nom et prénom" value={formData.firstName} onChange={e => setField('firstName', e.target.value)}/>
          </label>
          <label className="block text-[13px] font-semibold">Votre numéro WhatsApp *
            <div className="mt-2 flex gap-2">
              <select aria-label="Indicatif international" className="min-h-12 w-[88px] rounded-[15px] border border-[#E8E0E2] bg-[#FBF9F8] px-2 text-sm" value={formData.countryCode} onChange={e=>setFormData(prev=>({...prev,countryCode:e.target.value}))}>
                <option value="+221">+221</option><option value="+33">+33</option><option value="+225">+225</option><option value="+1">+1</option><option value="+44">+44</option><option value="+ autres">Autre</option>
              </select>
              <input type="tel" inputMode="tel" autoComplete="tel-national" required className={`${inputStyle} min-w-0 flex-1`} placeholder="77 123 45 67" value={formData.phone} onChange={e=>setField('phone', e.target.value)}/>
            </div>
          </label>
          <label className="block text-[13px] font-semibold">Date de l’événement *
            <input required type="date" className={`${inputStyle} mt-2`} value={formData.eventDate} onChange={e => setField('eventDate', e.target.value)}/>
          </label>
          <label className="block text-[13px] font-semibold">Heure souhaitée
            <input type="time" className={`${inputStyle} mt-2`} value={formData.eventTime} onChange={e => setField('eventTime', e.target.value)}/>
          </label>
          <label className="block text-[13px] font-semibold sm:col-span-2">Lieu / quartier de votre événement *
            <input required className={`${inputStyle} mt-2`} placeholder="Ex. Dakar, Almadies" value={formData.address} onChange={e => setField('address', e.target.value)}/>
          </label>
          <label className="block text-[13px] font-semibold sm:col-span-2">Précisions pour notre équipe
            <textarea rows={4} className={`${inputStyle} mt-2 resize-y`} placeholder="Thème, couleurs, déroulement ou autres envies..." value={formData.message} onChange={e => setField('message', e.target.value)}/>
          </label>
        </div>
        <p className="mt-5 text-[13px] leading-6 text-[#70666A]">Les frais de déplacement sont payants et varient selon le lieu de l’événement. Le devis et la disponibilité sont confirmés par notre équipe.</p>
        {error && <p role="alert" className="mt-4 text-sm font-semibold text-red-700">{error}</p>}
        <button type="submit" className="mt-6 flex min-h-13 w-full items-center justify-center gap-2 rounded-full bg-[#198C56] px-6 text-sm font-bold text-white transition-colors hover:bg-[#126C43]">
          <MessageCircle size={19}/> Envoyer ma demande sur WhatsApp <ArrowUpRight size={17}/>
        </button>
        <p className="mt-3 text-center text-xs leading-5 text-[#81777A]">WhatsApp s’ouvrira avec votre demande préremplie. Appuyez sur Envoyer pour la transmettre à Solly.</p>
        {readyToSend && <a className="mt-3 block text-center text-sm font-semibold text-solly-pink underline" href={makeWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Ouvrir de nouveau WhatsApp</a>}
      </div>
    </form>
  );
}
