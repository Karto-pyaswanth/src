import React, { useState } from "react";
import {
    Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, Pagination, Select, MenuItem, FormControl, Typography
} from "@mui/material";

const ORANGE_ACCENT = "#F04F2A";

// Mock data for the details table
const tableData = [
  { id: 1, institution: 'ABC 1', partner: '12345', location: 'Region A, State A, City A', teams: '2 Teams', individuals: 10,  submissions:'2',payments:'2990'},
  { id: 2, institution: 'ABC 2', partner: '54321', location: 'Region A, State A, City A', teams: '25 Teams', individuals: 11, submissions:'1',payments:'2990' },
  { id: 3, institution: 'ABC 3', partner: '23452', location: 'Region A, State A, City A', teams: '22 Teams', individuals: 12, submissions:'2',payments:'2990' },
  { id: 4, institution: 'ABC 4', partner: '98761', location: 'Region A, State A, City A', teams: '23 Teams', individuals: 12, submissions:'1',payments:'2990' },
  { id: 5, institution: 'ABC 5', partner: '87667', location: 'Region A, State A, City A', teams: '22 Teams', individuals: 12, submissions:'1',payments:'2990' },
  { id: 6, institution: 'ABC 6', partner: '45454', location: 'Region A, State A, City A', teams: '22 Teams', individuals: 11, submissions:'1',payments:'2990' },
];

const DetailsPage = () => {
    const [page, setPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    // Calculate the total number of pages
    const totalPages = Math.ceil(tableData.length / rowsPerPage);

    // Calculate the data to display on the current page
    const startIndex = (page - 1) * rowsPerPage;
    const endIndex = startIndex + rowsPerPage;
    const paginatedData = tableData.slice(startIndex, endIndex);

    // Handle page change
    const handlePageChange = (event, value) => {
        setPage(value);
    };

    // Handle rows per page change
    const handleRowsPerPageChange = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(1); // Reset to first page when rows per page changes
    };

    return (
        <Paper
            variant="outlined"
            sx={{
                borderColor: "#e0e0e0",
                borderRadius: 3,
                backgroundColor: "#FFFFFF",
                overflow: "hidden",
                mt: 2,
            }}
        >
            <TableContainer sx={{
                '&::-webkit-scrollbar': { height: '8px' },
                '&::-webkit-scrollbar-thumb': { backgroundColor: ORANGE_ACCENT, borderRadius: '4px' },
                '&::-webkit-scrollbar-track': { backgroundColor: '#f1f1f1' }
            }}>
                <Table sx={{ minWidth: 800 }} aria-label="details table">
                    <TableHead sx={{ bgcolor: "grey.100" }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Institution Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Partner Name</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Location</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Registered Teams</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Registered Individuals</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Submissions Completed</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Payment Received</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {paginatedData.map((row) => (
                            <TableRow key={row.id} hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                                <TableCell>{row.institution}</TableCell>
                                <TableCell>{row.partner}</TableCell>
                                <TableCell>{row.location}</TableCell>
                                <TableCell>{row.teams}</TableCell>
                                <TableCell>{row.individuals}</TableCell>
                                <TableCell>{row.submissions}</TableCell>
                                <TableCell>{row.payments}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>
            
            <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e0e0e0', flexWrap: 'wrap', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="body2" color="text.secondary">Rows per page</Typography>
                    <FormControl variant="outlined" size="small">
                        <Select 
                            value={rowsPerPage} 
                            onChange={handleRowsPerPageChange} 
                            sx={{ borderRadius: 2, '.MuiOutlinedInput-notchedOutline': { borderColor: 'grey.300' } }}
                        >
                            <MenuItem value={5}>5</MenuItem>
                            <MenuItem value={10}>10</MenuItem>
                            <MenuItem value={20}>20</MenuItem>
                        </Select>
                    </FormControl>
                    <Typography variant="body2" color="text.secondary">
                        {`${startIndex + 1}–${Math.min(endIndex, tableData.length)} of ${tableData.length}`}
                    </Typography>
                </Box>
                <Pagination
                    count={totalPages}
                    page={page}
                    onChange={handlePageChange}
                    variant="outlined"
                    shape="rounded"
                    sx={{
                        '& .MuiPaginationItem-root.Mui-selected': { backgroundColor: ORANGE_ACCENT, color: 'white', borderColor: ORANGE_ACCENT },
                        '& .MuiPaginationItem-previousNext:last-of-type': { backgroundColor: ORANGE_ACCENT, color: 'white' }
                    }}
                />
            </Box>
        </Paper>
    );
};

export default DetailsPage;