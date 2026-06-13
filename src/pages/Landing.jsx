import { Link } from "react-router-dom";
function Landing() {
  return (
    <div className="min-h-screen" 
    style={{
    backgroundColor: "#F8F1E7",
    color: "#2B2B2B"
  }}
>

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-8 py-6">

        <h1 className="text-2xl font-bold text-orange-500">
            Spendly
        
        </h1>

        <div className="flex gap-8 text-slate-600 font-medium">
          <a href="#" className="hover:text-blue-600 transition">
            Features
          </a>

          <a href="#" className="hover:text-blue-600 transition">
            How It Works
          </a>

          <a href="#" className="hover:text-blue-600 transition">
            Reviews
          </a>
        </div>

        <div className="flex gap-4 items-center">

          <Link
            to="/login"
            className="text-slate-700 hover:text-blue-600 font-medium transition"
          >
            Sign In
          </Link>

          <Link
            to="/signup"
            className="bg-orange-500 text-white px-5 py-2.5 rounded-full inline-block"
          >
            Get Started
          </Link>

        </div>

      </nav>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-8 pt-16 pb-10 text-center">

        <div className="inline-flex items-center bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          ✨ Smart Personal Finance
        </div>

        <h1 className="text-6xl md:text-7xl font-bold leading-tight">
          Spend Smart,
          <br />
          Feel Better
        </h1>

        <p className="text-slate-600 mt-6 max-w-2xl mx-auto text-lg">
          Track expenses, manage budgets, and gain valuable insights
          into your spending habits with Spendly.
        </p>

        <div className="flex justify-center gap-4 mt-10">
          <Link
            to="/signup">
            <button className="bg-orange-500 hover:bg-orange-500 text-white px-7 py-3 rounded-full font-medium transition">
                Start Your Journey
            </button>
          </Link>

          <button className="border border-slate-300 hover:border-blue-600 px-7 py-3 rounded-full font-medium transition">
            Watch Demo
          </button>

        </div>

      </section>

      {/* Product Showcase */}
      <section className="max-w-6xl mx-auto px-8 py-20">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Phone Mockup */}
          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 bg-blue-300 blur-3xl opacity-30 rounded-full"></div>

              <div className="relative w-[320px] h-[650px] bg-zinc-900 rounded-[40px] border border-zinc-700 p-6 shadow-2xl">

                <div className="flex justify-between text-sm text-gray-400">
                  <span>9:41</span>
                  <span>🔋</span>
                </div>

                <div className="mt-8">

                  <h2 className="text-xl font-semibold text-white">
                    Hello, Krithika 👋
                  </h2>

                  <p className="text-gray-400 text-sm mt-1">
                    Your financial summary
                  </p>

                  <div className="bg-white text-black rounded-2xl p-5 mt-6">
                    <p className="text-sm">Total Balance</p>

                    <h3 className="text-3xl font-bold mt-2">
                      ₹12,450
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4">

                    <div className="bg-zinc-800 rounded-xl p-4">
                      <p className="text-sm text-gray-400">
                        Income
                      </p>

                      <h3 className="font-bold text-white mt-2">
                        ₹20,000
                      </h3>
                    </div>

                    <div className="bg-zinc-800 rounded-xl p-4">
                      <p className="text-sm text-gray-400">
                        Expense
                      </p>

                      <h3 className="font-bold text-white mt-2">
                        ₹7,550
                      </h3>
                    </div>

                  </div>

                  <div className="mt-6">

                    <h4 className="font-semibold text-white mb-3">
                      Recent Transactions
                    </h4>

                    <div className="space-y-3">

                      <div className="bg-zinc-800 p-3 rounded-xl flex justify-between text-white">
                        <span>Food</span>
                        <span>-₹450</span>
                      </div>

                      <div className="bg-zinc-800 p-3 rounded-xl flex justify-between text-white">
                        <span>Transport</span>
                        <span>-₹120</span>
                      </div>

                      <div className="bg-zinc-800 p-3 rounded-xl flex justify-between text-white">
                        <span>Salary</span>
                        <span className="text-green-400">
                          +₹5000
                        </span>
                      </div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Features */}
          <div>

            <h2 className="text-4xl font-bold mb-8">
              Everything you need to manage your money
            </h2>

            <div className="space-y-6">

              <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-bold">
                  💰 Smart Budgeting
                </h3>

                <p className="text-slate-600 mt-2">
                  Create spending limits for categories like Food,
                  Transport and Shopping.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-bold">
                  📊 Spending Analytics
                </h3>

                <p className="text-slate-600 mt-2">
                  Visualize where your money goes through charts,
                  reports and spending trends.
                </p>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition">
                <h3 className="text-xl font-bold">
                  ⚡ AI Insights
                </h3>

                <p className="text-slate-600 mt-2">
                  Receive personalized recommendations to improve
                  your financial habits.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Landing;