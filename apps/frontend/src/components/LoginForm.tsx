// import { FC, useState, createContext, useContext } from 'react';
// import { useNavigate } from 'react-router-dom';
// // import { useAuth } from './AuthContext';
// import Card from './Card.tsx';
// import Input from './Input';
// import Button from './Button';
// import H from './H.tsx';
// import Dialog from './Dialog.tsx';
// import { useAuth0 } from '@auth0/auth0-react';
//
// interface LoginFormContext {
//     loginFormVisible: boolean;
//     setLoginFormVisible: React.Dispatch<React.SetStateAction<boolean>>;
// }
//
// const LoginFormContext = createContext<LoginFormContext | undefined>(undefined);
//
// export const LoginFormProvider: FC<{ children: React.ReactNode }> = ({ children }) => {
//     const [visible, setVisible] = useState(false);
//
//     return (
//         <LoginFormContext.Provider
//             value={{ loginFormVisible: visible, setLoginFormVisible: setVisible }}
//         >
//             {children}
//         </LoginFormContext.Provider>
//     );
// };
//
// export const useLoginForm = () => {
//     const context = useContext(LoginFormContext);
//     if (!context) {
//         throw new Error('useLoginForm must be used within a LoginFormProvider');
//     }
//     return context;
// };
//
// const LoginForm: FC = () => {
//     const { isAuthenticated } = useAuth0();
//     const { loginFormVisible, setLoginFormVisible } = useLoginForm();
//
//     const [username, setUsername] = useState('');
//     const [password, setPassword] = useState('');
//
//     const navigate = useNavigate();
//
//     const erroneousInputClassName =
//         'placeholder-red-300 border-red-300 hover:border-red-400 outline-red-400';
//     const defaultInvalidMsgClassName = 'hidden';
//     const erroneousInvalidMsgClassName = 'text-red-400 text-sm text-left';
//     const [inputClassName, setInputClassName] = useState('');
//     const [invalidMsgClassName, setInvalidMsgClassName] = useState(defaultInvalidMsgClassName);
//
//     function submitLoginForm(event: React.FormEvent<HTMLFormElement>) {
//         event.preventDefault();
//
//         // const loginSuccessful = login(username, password);
//
//         if (true) {
//             setLoginFormVisible(false);
//             navigate('/map');
//             setUsername('');
//             setPassword('');
//         } else {
//             setInputClassName(erroneousInputClassName);
//             setInvalidMsgClassName(erroneousInvalidMsgClassName);
//         }
//     }
//
//     return (
//         <Dialog isOpen={loginFormVisible} setIsOpen={setLoginFormVisible}>
//             <Card className="w-90 overflow-y-auto">
//                 <form onSubmit={submitLoginForm}>
//                     <div className="flex flex-col p-8 gap-4">
//                         <H variant={4} text="Staff Login" className="text-center mb-4" />
//                         <Input
//                             placeholder="Username"
//                             value={username}
//                             onChange={(e) => {
//                                 setUsername(e.target.value);
//                                 setInputClassName('');
//                                 setInvalidMsgClassName(defaultInvalidMsgClassName);
//                             }}
//                             className={inputClassName}
//                         />
//                         <Input
//                             type="password"
//                             placeholder="Password"
//                             value={password}
//                             onChange={(e) => {
//                                 setPassword(e.target.value);
//                                 setInputClassName('');
//                                 setInvalidMsgClassName(defaultInvalidMsgClassName);
//                             }}
//                             className={inputClassName}
//                         />
//                         <p className={invalidMsgClassName}>Invalid login</p>
//                     </div>
//                     <div className="grid grid-cols-2 p-8 gap-4 bg-gray-100">
//                         <Button
//                             type="button"
//                             variant="regular"
//                             text="Cancel"
//                             onClick={() => setLoginFormVisible(false)}
//                         />
//                         <Button type="submit" variant="suggested" text="Login" />
//                     </div>
//                 </form>
//             </Card>
//         </Dialog>
//     );
// };
//
// export default LoginForm;
