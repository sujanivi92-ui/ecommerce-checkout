import CheckoutForm from './components/CheckoutForm'
import './index.css'

function App() {
  return (
    <div className="container">
      <div className="header">
        <h1>SwiftCart Checkout</h1>
        <p>Complete your purchase with secure payment</p>
      </div>
      <CheckoutForm />
    </div>
  )
}

export default App