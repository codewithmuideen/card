import { useParams, Link } from 'react-router-dom'

const docs = {
  privacy: {
    title: 'Privacy Policy',
    intro: 'Your privacy matters. This policy explains what we collect, how we use it, and the rights you have.',
    sections: [
      { h: 'Information We Collect', p: 'We collect only the information necessary to validate cards, fulfill purchases, and provide support — such as your email, billing details, and selected card information.' },
      { h: 'How We Use Your Data', p: 'We use your data to operate the platform, process transactions, prevent fraud, and improve your experience. We do not sell your personal information.' },
      { h: 'Data Security', p: 'All data is transmitted with 256-bit SSL/TLS encryption and protected under PCI DSS Level 1 standards.' },
      { h: 'Your Rights', p: 'You have the right to access, correct, and delete your personal data at any time by contacting support.' },
    ],
  },
  terms: {
    title: 'Terms of Service',
    intro: 'By using Card Validity you agree to the following terms. Please read them carefully.',
    sections: [
      { h: 'Use of Service', p: 'You agree to use the service only for lawful purposes and in accordance with these terms.' },
      { h: 'Accounts', p: 'You are responsible for maintaining the confidentiality of your credentials and all activities under your account.' },
      { h: 'Purchases', p: 'All purchases are subject to verification. We may refuse or refund any transaction at our discretion to prevent fraud.' },
      { h: 'Liability', p: 'We are not liable for any indirect damages resulting from the use of our service to the maximum extent permitted by law.' },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    intro: 'We use cookies and similar technologies to enhance your experience. This policy explains how.',
    sections: [
      { h: 'What Are Cookies', p: 'Cookies are small text files stored on your device that help websites remember information about your visit.' },
      { h: 'Types We Use', p: 'We use essential cookies for site functionality, analytics cookies to understand usage, and preference cookies to remember your choices.' },
      { h: 'Managing Cookies', p: 'You can manage cookies through your browser settings. Disabling cookies may affect site functionality.' },
    ],
  },
}

export default function Legal() {
  const { doc } = useParams()
  const data = docs[doc] || docs.privacy
  return (
    <section className="section">
      <div className="container-wide max-w-3xl">
        <Link to="/" className="text-sm text-brand-700 font-semibold hover:text-brand-800">← Back home</Link>
        <h1 className="font-display font-extrabold text-3xl sm:text-4xl mt-4 text-ink-900">{data.title}</h1>
        <p className="mt-3 text-ink-600">{data.intro}</p>

        <div className="mt-10 space-y-8">
          {data.sections.map(s => (
            <div key={s.h}>
              <h2 className="font-display font-bold text-xl text-ink-900">{s.h}</h2>
              <p className="mt-2 text-ink-600 leading-relaxed">{s.p}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-3 flex-wrap">
          <Link to="/legal/privacy" className="btn-secondary !py-2 !px-4 text-sm">Privacy Policy</Link>
          <Link to="/legal/terms"   className="btn-secondary !py-2 !px-4 text-sm">Terms of Service</Link>
          <Link to="/legal/cookies" className="btn-secondary !py-2 !px-4 text-sm">Cookie Policy</Link>
        </div>
      </div>
    </section>
  )
}
