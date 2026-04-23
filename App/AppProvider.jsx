import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { LanguageProvider } from "../src/components/common/languageContext";
import ErrorBoundary from "../src/components/errorboundary";
import AppRoutes from "./routes";
import store from "./store";

function AppProvider() {
	return (
		<Provider store={store}>
			<LanguageProvider>
				<ErrorBoundary>
					<BrowserRouter>
						<AppRoutes />
					</BrowserRouter>
				</ErrorBoundary>
			</LanguageProvider>
		</Provider>
	);
}

export default AppProvider;
