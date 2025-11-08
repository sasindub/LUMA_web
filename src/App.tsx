import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Header from './layout/Header'
import Footer from './layout/Footer'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import ScrollToTop from './components/ScrollToTop'

function App() {
	return (
		<BrowserRouter>
			<ScrollToTop />
			<div className="min-h-dvh flex flex-col bg-night text-ivory">
				<Header />
				<main className="flex-1 pt-16 lg:pt-20">
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/gallery" element={<Gallery />} />
						<Route path="*" element={<Navigate to="/" replace />} />
					</Routes>
				</main>
				<Footer />
			</div>
		</BrowserRouter>
	)
}

export default App
