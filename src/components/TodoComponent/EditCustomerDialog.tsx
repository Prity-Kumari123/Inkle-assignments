import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Autocomplete,
  IconButton,
  Box,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import type { Row } from './types';

type Props = {
  open: boolean;
  initialRow: Row | null;
  options: string[];
  onClose: () => void;
  onSave: (row: Row) => void;
};

const EditCustomerDialog: React.FC<Props> = ({ open, initialRow, options, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [country, setCountry] = useState<string | null>(null);

  useEffect(() => {
    setName(initialRow?.name || '');
    setCountry(initialRow?.country || null);
  }, [initialRow]);

  const handleSave = () => {
    if (!initialRow) return;
    const payload: Row = { ...initialRow, name: name, country: country || '' };
    onSave(payload);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth PaperProps={{ sx: { minHeight: 520 } }}>
      <DialogTitle className="edit-dialog-title">
        <Box component="span">Edit Customer</Box>
        <IconButton className="dialog-close-btn" aria-label="close" onClick={onClose} size="small">
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box className="edit-form">
          <TextField
            label="Name"
            required
            value={name}
            onChange={e => setName(e.target.value)}
            fullWidth
            size="small"
            className="field-name"
          />

          <Autocomplete
            options={options}
            value={country}
            onChange={(_, v) => setCountry(v)}
            renderInput={(params) => <TextField {...params} label="Country" size="small" />}
            freeSolo
            className="field-country"
          />
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} className="cancel-btn">Cancel</Button>
        <Button onClick={handleSave} variant="contained" className="save-btn">Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditCustomerDialog;
