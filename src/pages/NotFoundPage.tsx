import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

function NotFoundPage() {
  return (
    <section className="empty_state">
      <p className="not_found_code">404</p>
      <h1 className="page_title">Page not found.</h1>
      <Button asChild>
        <Link to="/">Back to toys</Link>
      </Button>
    </section>
  )
}

export default NotFoundPage