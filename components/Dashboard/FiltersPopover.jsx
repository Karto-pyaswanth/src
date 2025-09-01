import React from 'react';
import {
    Box,
    Button,
    FormControl,
    Grid,
    MenuItem,
    Popover,
    Select,
    Typography,
    TextField,
} from '@mui/material';
import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import ReplayIcon from '@mui/icons-material/Replay';

// A helper component for each filter field to reduce repetition
const FilterField = ({ label, children }) => (
    <Box>
        <Typography variant="body2" fontWeight={500} sx={{ mb: 0.5, color: 'text.primary' }}>
            {label}
        </Typography>
        {children}
    </Box>
);

const FiltersPopover = ({ open, anchorEl, onClose }) => {
    // Dummy state for demonstration
    const [region, setRegion] = React.useState("");
    const [state, setState] = React.useState("");
    const [city, setCity] = React.useState("");
    const [partner, setPartner] = React.useState("");
    const [fromDate, setFromDate] = React.useState(null);
    const [toDate, setToDate] = React.useState(null);

    const handleReset = () => {
        setRegion("");
        setState("");
        setCity("");
        setPartner("");
        setFromDate(null);
        setToDate(null);
    };

    const handleApply = () => {
        // Logic to apply filters would go here
        console.log("Applying filters...");
        onClose();
    };

    return (
        <Popover
            open={open}
            anchorEl={anchorEl}
            onClose={onClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
            PaperProps={{
                sx: {
                    p: 3,
                    borderRadius: 3,
                    width: { xs: '90%', sm: 520 },
                    marginTop: '8px',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
                },
            }}
        >
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
                Filters
            </Typography>

            {/* Filter Inputs */}
            <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                    <FilterField label="Region">
                        <FormControl fullWidth size="small">
                            <Select value={region} onChange={(e) => setRegion(e.target.value)} displayEmpty>
                                <MenuItem value=""><em>Select Region</em></MenuItem>
                                <MenuItem value="North">North</MenuItem>
                                <MenuItem value="South">South</MenuItem>
                                <MenuItem value="East">East</MenuItem>
                                <MenuItem value="West">West</MenuItem>
                            </Select>
                        </FormControl>
                    </FilterField>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <FilterField label="State">
                        <FormControl fullWidth size="small">
                            <Select value={state} onChange={(e) => setState(e.target.value)} displayEmpty>
                                <MenuItem value=""><em>Select State</em></MenuItem>
                                <MenuItem value="Maharashtra">Maharashtra</MenuItem>
                                <MenuItem value="Gujarat">Gujarat</MenuItem>
                                <MenuItem value="Rajasthan">Rajasthan</MenuItem>
                                <MenuItem value="Karnataka">Karnataka</MenuItem>
                            </Select>
                        </FormControl>
                    </FilterField>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <FilterField label="City">
                        <FormControl fullWidth size="small">
                            <Select value={city} onChange={(e) => setCity(e.target.value)} displayEmpty>
                                <MenuItem value=""><em>Select City</em></MenuItem>
                                <MenuItem value="Mumbai">Mumbai</MenuItem>
                                <MenuItem value="Ahmedabad">Ahmedabad</MenuItem>
                                <MenuItem value="Jaipur">Jaipur</MenuItem>
                                <MenuItem value="Bangalore">Bangalore</MenuItem>
                            </Select>
                        </FormControl>
                    </FilterField>
                </Grid>
                <Grid item xs={12} sm={6}>
                    <FilterField label="Partner">
                        <FormControl fullWidth size="small">
                            <Select value={partner} onChange={(e) => setPartner(e.target.value)} displayEmpty>
                                <MenuItem value=""><em>Select Partner</em></MenuItem>
                                <MenuItem value="Partner A">12345</MenuItem>
                                <MenuItem value="Partner B">23456</MenuItem>
                                <MenuItem value="Partner C">54321</MenuItem>
                            </Select>
                        </FormControl>
                    </FilterField>
                </Grid>
            </Grid>

            {/* Date Range */}
            <Box mt={2}>
                <Typography variant="body2" fontWeight={500} sx={{ mb: 1, color: 'text.primary' }}>
                    Date Range
                </Typography>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                             <FilterField label="From">
                                <DatePicker
                                    value={fromDate}
                                    onChange={(newValue) => setFromDate(newValue)}
                                    slotProps={{ textField: { size: 'small', fullWidth: true, placeholder: 'Select Date' } }}
                                />
                             </FilterField>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FilterField label="To">
                                <DatePicker
                                    value={toDate}
                                    onChange={(newValue) => setToDate(newValue)}
                                    slotProps={{ textField: { size: 'small', fullWidth: true, placeholder: 'Select Date' } }}
                                />
                             </FilterField>
                        </Grid>
                    </Grid>
                </LocalizationProvider>
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4 }}>
                <Button
                    startIcon={<ReplayIcon />}
                    onClick={handleReset}
                    sx={{ color: 'text.secondary', textTransform: 'none', '&:hover': { bgcolor: 'action.hover' } }}
                >
                    Reset
                </Button>
                <Box>
                    <Button
                        variant="outlined"
                        onClick={onClose}
                        sx={{
                            mr: 1,
                            borderColor: 'grey.400',
                            color: 'text.primary',
                            textTransform: 'none',
                            borderRadius: 2,
                            '&:hover': {
                                borderColor: 'grey.600',
                                bgcolor: 'action.hover'
                            }
                        }}
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleApply}
                        sx={{
                            bgcolor: '#F04F2A',
                            textTransform: 'none',
                            borderRadius: 2,
                            '&:hover': { bgcolor: '#d3483e' }
                        }}
                    >
                        Apply
                    </Button>
                </Box>
            </Box>
        </Popover>
    );
};

export default FiltersPopover;