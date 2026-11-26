# Putting the site live

GitHub Pages, at medic-time.poweredbyghosts.com.
The repo has to be public for Pages on a free GitHub plan. Nothing in it is private.

1. **Verify the domain on GitHub.** Your GitHub profile Settings > Pages > Add a domain: `poweredbyghosts.com`.
   GitHub shows a TXT record. Add it in DreamHost, then press Verify. This covers every subdomain.

2. **Make the repo and push.** Unzip `medic-time-site.zip`, then:

   ```
   cd medic-time-site
   npm install
   git init -b main
   git add .
   git commit -m "Medic Time site"
   gh repo create medic-time-site --public --source=. --push
   ```

3. **Turn on Pages.** Repo Settings > Pages > Source: **GitHub Actions**. The first push runs the deploy.
   Then Custom domain: `medic-time.poweredbyghosts.com`, Save.

4. **DreamHost DNS.** In poweredbyghosts.com's DNS records add one record:

   | Host | Type | Value |
   |---|---|---|
   | medic-time | CNAME | scottsucksatprogramming.github.io |

   Leave everything else as it is: the bare domain's redirect, pension.poweredbyghosts.com and any mail (MX) records.

5. **HTTPS.** When Pages says the DNS check passed, tick Enforce HTTPS. The certificate can take a while.

6. **Check.**
   - medic-time.poweredbyghosts.com loads.
   - pension.poweredbyghosts.com still loads.

After that, an update is a new file in `src/content/updates/` pushed to main.
