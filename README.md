# Next.js Application

This is a **Next.js** application bootstrapped with **create-next-app**. It runs using **Node.js** and **npm**.

---

## 📦 How to Open the Project (From ZIP File)

Follow these steps after you download and unzip the project:

### 1️⃣ Unzip the Project

Extract the ZIP file to any folder on your computer.

### 2️⃣ Open the Project Folder

Open the extracted folder in your code editor (VS Code recommended).

### 3️⃣ Install Dependencies

Make sure **Node.js** is installed on your system, then run:

```bash
npm i
```

This will install all required packages listed in `package.json`.

### 4️⃣ Run the Development Server

Start the local development server with:

```bash
npm run dev
```

### 5️⃣ Open in Browser

Once the server starts, open your browser and go to:

```
http://localhost:3000
```

You should now see the application running.

---

## 🔁 Replacing the Base API (Redux Toolkit Query)

If your project uses **Redux Toolkit Query**, replace your existing base API file with the following:

**File path:**

```
src/redux/api/baseApi.ts
```

This base API:

* Uses `fetchBaseQuery`
* Automatically attaches the access token from Redux state
* Handles **401 errors** by refreshing the token
* Logs the user out if refresh fails

Make sure this file fully replaces your old `baseApi.ts` implementation.

---

## 🛠 Editing the Project

* Main page file: `app/page.tsx`
* The page automatically updates when you save changes.

---

## 📚 Learn More

* [Next.js Documentation](https://nextjs.org/docs)
* [Learn Next.js](https://nextjs.org/learn)

---

## 🚀 Deployment

You can deploy this project easily using **Vercel**, the platform built by the creators of Next.js.

For more details, visit:
[https://nextjs.org/docs/app/building-your-application/deploying](https://nextjs.org/docs/app/building-your-application/deploying)

---

✅ You are now ready to run and develop this Next.js project!
