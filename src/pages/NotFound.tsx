import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { PageHeader } from '../components/PageHeader';

/** The default error pages: "not found" (404) and "unauthorized" (401/403). */
export function NotFound({ kind = 'notFound' }: { kind?: 'notFound' | 'unauthorized' }) {
  const { t, to } = useI18n();
  const text = t[kind];
  return (
    <>
      <PageHeader title={text.title} intro={text.body} />
      <div className="section">
        <p className="container center">
          <Link className="btn btn-primary" to={to('/')}>
            {text.home}
          </Link>
        </p>
      </div>
    </>
  );
}
