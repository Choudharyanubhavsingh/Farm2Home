// import jwt from "jsonwebtoken";


// const authUser = async (req, res, next) => {
//   const { token } = req.cookies;

//   if (!token) {
//     return res.json({ success: false, message: "Not Authorized" });
//   }

//   try {
//     const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);
//     if (tokenDecode.id) {
//       req.body.userId = tokenDecode.id;
//     } else {
//       return res.json({ success: false, message: "Not Authorized" });
//     }
//     next();
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// export default authUser;

// // import jwt from "jsonwebtoken";

// // const authUser = (req, res, next) => {
// //   const token = req.cookies.token;

// //   if (!token) {
// //     return res.status(401).json({ success: false, message: "Not Authorized" });
// //   }

// //   try {
// //     const decoded = jwt.verify(token, process.env.JWT_SECRET);
// //     req.userId = decoded.id;   // 👈 IMPORTANT
// //     next();
// //   } catch (error) {
// //     return res.status(401).json({ success: false, message: "Invalid Token" });
// //   }
// // };

// // export default authUser;


import jwt from "jsonwebtoken";

const authUser = (req, res, next) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ success: false, message: "Not Authorized" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;   // ✅ THIS IS THE KEY LINE
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid Token" });
  }
};

export default authUser;
