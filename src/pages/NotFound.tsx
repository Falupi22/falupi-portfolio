import { Link } from 'react-router-dom';
import { useI18n } from '../i18n';
import { PageHeader } from '../components/PageHeader';

export function NotFound() {
  const { t, to } = useI18n();
  return (
    <>
      <PageHeader title={t.notFound.title} intro={t.notFound.body} />
      <div className="section">
        <p className="container center">
          <Link className="btn btn-primary" to={to('/')}>
            {t.notFound.home}
          </Link>
        </p>
      </div>
    </>
  );
}
