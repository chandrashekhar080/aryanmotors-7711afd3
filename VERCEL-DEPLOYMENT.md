# Free hosting on Vercel

Both sites use the same code and the same Lovable Cloud data. You create two Vercel projects from one GitHub repository.

## Environment variables (both Vercel projects)
Copy these names and values from the project's `.env` file:
- `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, `VITE_SUPABASE_PROJECT_ID`
- `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_PROJECT_ID`

Admin project only: `VITE_ADMIN_ONLY` = `true`.

## Steps
1. Lovable → GitHub → Connect, create the repository.
2. vercel.com → sign up with GitHub (Hobby plan is free).
3. Add New → Project → import the repository. Name it `aryanmotors`. Leave framework as "Other"; `vercel.json` sets the build.
4. Add the environment variables above, then Deploy.
5. Settings → Domains → add `aryanmotors.in` and `www.aryanmotors.in`. Add the DNS records Vercel shows at your domain company.
6. Add New → Project → import the same repository again. Name it `aryanmotors-admin`, add the same variables plus `VITE_ADMIN_ONLY=true`, Deploy.
7. In that project, Settings → Domains → add `admin.aryanmotors.in` and add its DNS record.
8. Open `https://admin.aryanmotors.in`, sign up with `adminaryanmotors@gmail.com`, confirm the email, sign in.

Every change made in Lovable is pushed to GitHub and Vercel redeploys both sites automatically.
Note: Vercel's free Hobby plan is meant for non-commercial use; check Vercel's terms for a business site.
