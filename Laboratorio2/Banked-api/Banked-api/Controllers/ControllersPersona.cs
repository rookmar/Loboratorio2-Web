using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PersonasApi.Data;
using PersonasApi.Models;

namespace PersonasApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PersonasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PersonasController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/personas
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Persona>>> GetPersonas()
        {
            return await _context.Persons.ToListAsync();
        }

        // GET: api/personas/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Persona>> GetPersona(int id)
        {
            var persona = await _context.Persons.FindAsync(id);

            if (persona == null)
            {
                return NotFound();
            }

            return persona;
        }

        // POST: api/personas
        [HttpPost]
        public async Task<ActionResult<Persona>> PostPersona(Persona persona)
        {
            _context.Persons.Add(persona);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPersona), new { id = persona.Id }, persona);
        }

        // PUT: api/personas/5
        // esto debe corregirse porque no actualiza
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPersona(int id, [FromBody] Persona persona)
        {
            /* if (id != persona.Id)
                return BadRequest($"El id de la persona no existe {id}"); */

                var persona1 = await _context.Persons.FindAsync(id);
                if (persona1 == null)
                    return NotFound($"No se encontro la persona con el id: {id}");
                
                persona1.FirstName = persona.FirstName;
                persona1.LastName = persona.LastName;
                persona1.Email = persona.Email;
            

            _context.Entry(persona1).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
                return Ok(persona1);
            }
            catch (DbUpdateConcurrencyException)
            {
                return StatusCode(500, "Error al actualizar");
            }
        }

        // DELETE: api/personas/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePersona(int id)
        {
            var persona = await _context.Persons.FindAsync(id);
            if (persona == null)
            {
                return NotFound();
            }

            _context.Persons.Remove(persona);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool PersonaExists(int id)
        {
            return _context.Persons.Any(e => e.Id == id);
        }
    }
}
