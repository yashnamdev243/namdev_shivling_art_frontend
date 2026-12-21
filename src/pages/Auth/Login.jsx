// import { useState } from "react";
// import { Input, Button, Modal } from "antd";
// import {
//   MailOutlined,
//   LockOutlined,
//   ArrowRightOutlined,
// } from "@ant-design/icons";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import useAuth from "../../hooks/useAuth";

// export default function Login() {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { login } = useAuth();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);

//   const backgroundLocation = location.state?.backgroundLocation;
//   const from =
//     location.state?.from ||
//     (backgroundLocation
//       ? backgroundLocation.pathname + (backgroundLocation.search || "")
//       : "/");

//   // Closing just goes back to wherever the background page was
//   const closeModal = () =>
//     navigate(
//       backgroundLocation
//         ? backgroundLocation.pathname + (backgroundLocation.search || "")
//         : "/",
//       { replace: true },
//     );

//   const submit = async (e) => {
//     e.preventDefault();
//     if (!email.trim()) return toast.error("Please enter your email.");
//     if (!password) return toast.error("Please enter your password.");

//     try {
//       setLoading(true);
//       await login({ email: email.trim().toLowerCase(), password });
//       toast.success("Welcome back!");
//       navigate(from, { replace: true });
//     } catch (error) {
//       toast.error(error?.message || "Login failed.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal
//       open
//       onCancel={closeModal}
//       footer={null}
//       centered
//       width={430}
//       destroyOnHidden
//       maskClosable
//       closeIcon={null}
//       styles={{
//         body: { padding: 0 },
//         mask: { backdropFilter: "blur(3px)", background: "rgba(15,10,5,0.45)" },
//       }}
//       className="auth-modal"
//     >
//       {/* Header */}
//       <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-500 to-amber-400 px-7 pb-9 pt-7 text-center text-white">
//         <svg
//           className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.15]"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <defs>
//             <pattern
//               id="loginDots"
//               width="18"
//               height="18"
//               patternUnits="userSpaceOnUse"
//             >
//               <circle cx="2" cy="2" r="1.4" fill="white" />
//             </pattern>
//           </defs>
//           <rect width="100%" height="100%" fill="url(#loginDots)" />
//         </svg>
//         <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15 blur-2xl" />
//         <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-black/10 blur-2xl" />

//         <button
//           onClick={closeModal}
//           aria-label="Close"
//           className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 hover:rotate-90 duration-300"
//         >
//           <span className="text-sm leading-none">✕</span>
//         </button>

//         <div className="relative mx-auto flex h-[68px] w-[68px] items-center justify-center rounded-2xl bg-white/20 shadow-inner ring-1 ring-white/30">
//           <LockOutlined className="text-[28px]" />
//         </div>
//         <h1 className="relative mt-4 text-[22px] font-bold tracking-tight">
//           Welcome Back
//         </h1>
//         <p className="relative mt-1.5 text-[13px] text-white/85">
//           Login to continue to your account
//         </p>
//       </div>

//       {/* Body */}
//       <div className="px-7 pb-7 pt-6 sm:px-8">
//         <form onSubmit={submit} className="space-y-4">
//           <div>
//             <label className="mb-1.5 block text-[13px] font-semibold text-slate-600">
//               Email Address
//             </label>
//             <Input
//               size="large"
//               prefix={<MailOutlined className="mr-1 text-gray-400" />}
//               type="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               placeholder="you@example.com"
//               autoComplete="email"
//               className="!h-12 !rounded-2xl !border-gray-200 hover:!border-orange-300 focus-within:!border-orange-400 focus-within:!shadow-[0_0_0_3px_rgba(249,115,22,0.12)]"
//             />
//           </div>

//           <div>
//             <label className="mb-1.5 block text-[13px] font-semibold text-slate-600">
//               Password
//             </label>
//             <Input.Password
//               size="large"
//               prefix={<LockOutlined className="mr-1 text-gray-400" />}
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               placeholder="Enter your password"
//               autoComplete="current-password"
//               className="!h-12 !rounded-2xl !border-gray-200 hover:!border-orange-300 focus-within:!border-orange-400 focus-within:!shadow-[0_0_0_3px_rgba(249,115,22,0.12)]"
//             />
//           </div>

//           <Button
//             htmlType="submit"
//             type="primary"
//             loading={loading}
//             block
//             size="large"
//             className="!mt-2 !h-12 !rounded-2xl !border-0 !bg-gradient-to-r !from-orange-500 !to-amber-500 !font-semibold !shadow-lg !shadow-orange-500/25 transition hover:!-translate-y-0.5 hover:!shadow-xl"
//           >
//             <span className="flex items-center justify-center gap-2">
//               {loading ? "Signing in…" : "Login"}
//               {!loading && <ArrowRightOutlined className="text-xs" />}
//             </span>
//           </Button>
//         </form>

//         <div className="mt-6 flex items-center gap-3">
//           <span className="h-px flex-1 bg-gray-100" />
//           <span className="text-[11px] font-medium uppercase tracking-wider text-gray-400">
//             New here
//           </span>
//           <span className="h-px flex-1 bg-gray-100" />
//         </div>

//         <Link
//           to="/register"
//          state={{ from, backgroundLocation }}
//           className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-orange-200 bg-orange-50/60 py-3 text-sm font-semibold text-orange-600 transition hover:border-orange-300 hover:bg-orange-50"
//         >
//           Create a new account
//         </Link>
//       </div>
//     </Modal>
//   );
// }



import { useState } from "react";
import { Input, Button, Modal } from "antd";
import {
  MailOutlined,
  LockOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const backgroundLocation = location.state?.backgroundLocation;
  const from =
    location.state?.from ||
    (backgroundLocation
      ? backgroundLocation.pathname + (backgroundLocation.search || "")
      : "/");

  // Closing just goes back to wherever the background page was
  const closeModal = () =>
    navigate(
      backgroundLocation
        ? backgroundLocation.pathname + (backgroundLocation.search || "")
        : "/",
      { replace: true },
    );

  const submit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return toast.error("Please enter your email.");
    if (!password) return toast.error("Please enter your password.");

    try {
      setLoading(true);
      await login({ email: email.trim().toLowerCase(), password });
      toast.success("Welcome back!");
      navigate(from, { replace: true });
    } catch (error) {
      toast.error(error?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      open
      onCancel={closeModal}
      footer={null}
      centered
      width={430}
      destroyOnHidden
      maskClosable
      closeIcon={null}
      styles={{
        body: { padding: 0 },
        mask: { backdropFilter: "blur(3px)", background: "rgba(15,10,5,0.55)" },
        content: { padding: 0, borderRadius: 24, overflow: "hidden" },
      }}
      className="auth-modal"
    >
      {/* Header */}
      <div className="relative overflow-hidden bg-[#1C1A17] px-7 pb-9 pt-7 text-center text-white">
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="loginDots"
              width="18"
              height="18"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.4" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#loginDots)" />
        </svg>
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#D4AF6A]/[0.08] blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-black/20 blur-2xl" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#D4AF6A]/40 to-transparent" />

        <button
          onClick={closeModal}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 transition duration-300 hover:bg-white/[0.12] hover:text-white"
        >
          <span className="text-sm leading-none">✕</span>
        </button>

        <div className="relative mx-auto flex h-[64px] w-[64px] items-center justify-center rounded-2xl border border-[#D4AF6A]/30 bg-[#D4AF6A]/[0.08]">
          <LockOutlined className="text-[26px] text-[#D4AF6A]" />
        </div>
        <span className="relative mt-4 block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4AF6A]">
          Welcome Back
        </span>
        <h1 className="relative mt-1.5 text-[22px] font-bold tracking-tight">
          Continue Your Journey
        </h1>
        <p className="relative mt-1.5 text-[13px] text-white/60">
          Login to access your account
        </p>
      </div>

      {/* Body */}
      <div className="bg-[#FAF8F3] px-7 pb-7 pt-6 sm:px-8">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-[#4A453D]">
              Email Address
            </label>
            <Input
              size="large"
              prefix={<MailOutlined className="mr-1 text-[#A8823C]/70" />}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="!h-12 !rounded-2xl !border-[#1C1A17]/10 !bg-white hover:!border-[#A8823C]/40 focus-within:!border-[#A8823C]/60 focus-within:!shadow-[0_0_0_3px_rgba(168,130,60,0.12)]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-[#4A453D]">
              Password
            </label>
            <Input.Password
              size="large"
              prefix={<LockOutlined className="mr-1 text-[#A8823C]/70" />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="!h-12 !rounded-2xl !border-[#1C1A17]/10 !bg-white hover:!border-[#A8823C]/40 focus-within:!border-[#A8823C]/60 focus-within:!shadow-[0_0_0_3px_rgba(168,130,60,0.12)]"
            />
          </div>

          <Button
            htmlType="submit"
          //  type="primary"
            loading={loading}
            block
            size="large"
            className="!mt-2 !h-12 !rounded-2xl !border-0 !bg-[#1C1A17] !font-medium !shadow-none transition-all duration-200 hover:!-translate-y-0.5 hover:!bg-[#2A2620] !text-[#D4AF6A]"
          >
            <span className="flex items-center justify-center gap-2">
              {loading ? "Signing in…" : "Login"}
              {!loading && <ArrowRightOutlined className="text-[#D4AF6A] text-xs" />}
            </span>
          </Button>
        </form>

        <div className="mt-6 flex items-center gap-3">
          <span className="h-px flex-1 bg-[#1C1A17]/[0.08]" />
          <span className="text-[11px] font-medium uppercase tracking-wider text-[#8A8377]">
            New here
          </span>
          <span className="h-px flex-1 bg-[#1C1A17]/[0.08]" />
        </div>

        <Link
          to="/register"
         state={{ from, backgroundLocation }}
          className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-[#D4AF6A]/30 bg-[#A8823C]/[0.05] py-3 text-sm font-medium text-[#A8823C] transition-colors duration-200 hover:border-[#A8823C]/50 hover:bg-[#A8823C]/[0.08]"
        >
          Create a new account
        </Link>
      </div>
    </Modal>
  );
}