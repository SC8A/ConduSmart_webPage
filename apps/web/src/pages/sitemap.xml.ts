import {courses} from '../data/content'
export const GET=()=>new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...courses.map(c=>'cursos/'+c.slug+'/')].map(path=>'<url><loc>https://condusmart.com/'+path+'</loc></url>').join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}})
