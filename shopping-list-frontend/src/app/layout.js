import "../styles/global.css";
import Navbar from "../components/Navbar.jsx";
import AuthProvider from "../context/AuthContext.jsx"


export const metadata = {
  title: "Shopping List App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />

          <main>
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
