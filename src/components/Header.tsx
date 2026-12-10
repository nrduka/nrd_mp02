import { Link, NavLink } from 'react-router-dom'
import { ToyBrickIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CartBadge from './CartBadge'

function Header() {
  return (
    <header className="site_header">
      <div className="site_header_inner">
        <Link to="/" className="site_logo">
          <ToyBrickIcon className="site_logo_icon" />
          Laruan Lane
        </Link>

        <nav aria-label="Main navigation" className="site_nav">
          <Button variant="ghost" asChild>
            <NavLink to="/" end>Toys</NavLink>
          </Button>
          <CartBadge />
        </nav>
      </div>
    </header>
  )
}

export default Header