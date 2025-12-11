const searchMovies = async (req, res) => {
const t = req.query.title
if (!t) {
return res.status(400).json({ error: 'title is required' })
}

try {
res.json({
Search: [
{ Title: 'Example Movie', Year: '2003', imdbID: 'tt001' },
{ Title: 'Sample Title', Year: '2011', imdbID: 'tt002' }
]
})
} catch (e) {
console.log(e)
res.status(500).json({ error: 'error occurred' })
}
}

const getMovieDetails = async (req, res) => {
const id = req.params.id

try {
res.json({
Title: 'Movie Details',
imdbID: id,
Year: '2009',
Plot: 'temporary placeholder data'
})
} catch (e) {
console.log(e)
res.status(500).json({ error: 'error occurred' })
}
}

module.exports = {
searchMovies,
getMovieDetails
}
